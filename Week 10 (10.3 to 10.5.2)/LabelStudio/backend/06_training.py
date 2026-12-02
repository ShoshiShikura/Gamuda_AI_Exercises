import argparse
import hashlib
import json
import math
import random
import re
import shutil
import tempfile
from collections import Counter
from pathlib import Path

from ultralytics import YOLO


ROOT = Path(__file__).resolve().parent
PROJECT_DIR = ROOT / "project"
SOURCE_DATASET_DIR = ROOT / "construction-ppe"
IMAGE_SUFFIXES = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}


def load_examples():
    classes_file = PROJECT_DIR / "classes.txt"
    labels_dir = PROJECT_DIR / "labels"
    manifest_file = SOURCE_DATASET_DIR / "manifest.jsonl"

    for required_file in (classes_file, manifest_file):
        if not required_file.is_file():
            raise FileNotFoundError(f"Required file not found: {required_file}")
    if not labels_dir.is_dir():
        raise FileNotFoundError(f"Label folder not found: {labels_dir}")

    classes = [
        line.strip()
        for line in classes_file.read_text(encoding="utf-8").splitlines()
        if line.strip()
    ]
    if not classes:
        raise ValueError(f"No class names found in {classes_file}")

    manifest = {}
    for line_number, line in enumerate(
        manifest_file.read_text(encoding="utf-8").splitlines(), start=1
    ):
        if line.strip():
            record = json.loads(line)
            manifest[Path(record["file"]).stem] = record

    project_images = {}
    images_dir = PROJECT_DIR / "images"
    if images_dir.is_dir():
        for image in images_dir.rglob("*"):
            if image.is_file() and image.suffix.lower() in IMAGE_SUFFIXES:
                project_images.setdefault(image.stem, []).append(image)

    label_files = sorted(labels_dir.glob("*.txt"))
    if not label_files:
        raise FileNotFoundError(f"No YOLO label files found in {labels_dir}")

    examples = []
    seen_images = set()
    class_image_counts = Counter()

    for label_file in label_files:
        prefix, separator, source_stem = label_file.stem.partition("-")
        if not (separator and re.fullmatch(r"[0-9a-fA-F]{8}", prefix)):
            source_stem = label_file.stem

        candidates = project_images.get(label_file.stem, [])
        if not candidates:
            candidates = project_images.get(source_stem, [])
        if len(candidates) > 1:
            raise ValueError(
                f"Multiple exported images match {label_file.name}: {candidates}"
            )

        if candidates:
            image_file = candidates[0]
        else:
            record = manifest.get(source_stem)
            if record is None:
                raise FileNotFoundError(
                    f"Could not match {label_file.name} to an image in "
                    f"{images_dir} or {manifest_file}."
                )
            image_file = (
                SOURCE_DATASET_DIR
                / "images"
                / record["split"]
                / record["file"]
            )
            if not image_file.is_file():
                raise FileNotFoundError(
                    f"Image listed in the dataset manifest is missing: {image_file}"
                )
            expected_hash = record.get("sha256")
            if expected_hash:
                actual_hash = hashlib.sha256(image_file.read_bytes()).hexdigest()
                if actual_hash.lower() != expected_hash.lower():
                    raise ValueError(
                        f"Image hash does not match the dataset manifest: {image_file}"
                    )

        if image_file.resolve() in seen_images:
            raise ValueError(f"More than one label file refers to {image_file}")
        seen_images.add(image_file.resolve())

        image_classes = set()
        normalized_label_lines = []
        for line_number, line in enumerate(
            label_file.read_text(encoding="utf-8").splitlines(), start=1
        ):
            if not line.strip():
                continue
            values = line.split()
            if len(values) != 9:
                raise ValueError(
                    f"{label_file}:{line_number} has {len(values)} values; "
                    "YOLO OBB labels require a class ID and 8 polygon coordinates."
                )
            try:
                class_id = int(values[0])
                coordinates = [float(value) for value in values[1:]]
            except ValueError as error:
                raise ValueError(
                    f"{label_file}:{line_number} contains a non-numeric value."
                ) from error
            if class_id < 0 or class_id >= len(classes):
                raise ValueError(
                    f"{label_file}:{line_number} uses class {class_id}, but "
                    f"{classes_file} defines {len(classes)} classes."
                )
            if any(
                not math.isfinite(value) or value < -1e-6 or value > 1 + 1e-6
                for value in coordinates
            ):
                raise ValueError(
                    f"{label_file}:{line_number} has polygon coordinates outside [0, 1]."
                )
            coordinates = [min(1.0, max(0.0, value)) for value in coordinates]
            normalized_label_lines.append(
                f"{class_id} " + " ".join(f"{value:.12g}" for value in coordinates)
            )
            image_classes.add(class_id)

        for class_id in image_classes:
            class_image_counts[class_id] += 1
        examples.append(
            {
                "image": image_file,
                "label": label_file,
                "label_content": "\n".join(normalized_label_lines)
                + ("\n" if normalized_label_lines else ""),
                "classes": image_classes,
            }
        )

    if len(examples) < 2:
        raise ValueError("At least two labeled images are required for train/validation.")

    missing_classes = [
        name
        for class_id, name in enumerate(classes)
        if class_image_counts[class_id] == 0
    ]
    if missing_classes:
        raise ValueError(
            "The project labels contain no examples for: " + ", ".join(missing_classes)
        )

    return classes, examples, class_image_counts


def split_examples(examples, class_image_counts):
    validation_count = max(1, round(len(examples) * 0.2))
    validation_count = max(
        validation_count,
        sum(count >= 2 for count in class_image_counts.values()),
    )
    validation_count = min(validation_count, len(examples) - 1)

    for seed in range(1000):
        shuffled = list(examples)
        random.Random(seed).shuffle(shuffled)
        validation = shuffled[:validation_count]
        training = shuffled[validation_count:]

        training_classes = set().union(*(item["classes"] for item in training))
        validation_classes = set().union(*(item["classes"] for item in validation))
        if any(
            count >= 1 and class_id not in training_classes
            for class_id, count in class_image_counts.items()
        ):
            continue
        if any(
            count >= 2 and class_id not in validation_classes
            for class_id, count in class_image_counts.items()
        ):
            continue
        return training, validation

    raise ValueError(
        "Could not create a train/validation split containing the Helmet and Vest "
        "classes. Add more labeled images for each class."
    )


def prepare_dataset(dataset_dir):
    classes, examples, class_image_counts = load_examples()
    training, validation = split_examples(examples, class_image_counts)

    for split_name, split_examples_list in (
        ("train", training),
        ("val", validation),
    ):
        image_dir = dataset_dir / "images" / split_name
        label_dir = dataset_dir / "labels" / split_name
        image_dir.mkdir(parents=True, exist_ok=True)
        label_dir.mkdir(parents=True, exist_ok=True)
        for example in split_examples_list:
            shutil.copy2(example["image"], image_dir / example["image"].name)
            (label_dir / f"{example['image'].stem}.txt").write_text(
                example["label_content"],
                encoding="utf-8",
            )

    yaml_file = dataset_dir / "data.yaml"
    yaml_lines = [
        f"path: {json.dumps(dataset_dir.as_posix())}",
        "train: images/train",
        "val: images/val",
        "names:",
    ]
    yaml_lines.extend(
        f"  {class_id}: {json.dumps(name)}"
        for class_id, name in enumerate(classes)
    )
    yaml_file.write_text("\n".join(yaml_lines) + "\n", encoding="utf-8")
    return yaml_file, len(training), len(validation)


def main():
    parser = argparse.ArgumentParser(
        description="Train the Helmet/Vest YOLO OBB model."
    )
    parser.add_argument(
        "--resume",
        action="store_true",
        help="Continue from runs/obb/helmet-vest/weights/last.pt.",
    )
    args = parser.parse_args()

    run_dir = ROOT / "runs" / "obb" / "helmet-vest"
    last_checkpoint = run_dir / "weights" / "last.pt"
    if args.resume and not last_checkpoint.is_file():
        raise FileNotFoundError(
            f"Cannot resume because the checkpoint does not exist: {last_checkpoint}"
        )

    with tempfile.TemporaryDirectory(prefix="helmet-vest-obb-") as temp_dir:
        data_yaml, training_count, validation_count = prepare_dataset(Path(temp_dir))
        print(
            f"Training on {training_count} images and validating on "
            f"{validation_count} images."
        )

        if args.resume:
            model = YOLO(str(last_checkpoint))
            model.train(
                data=str(data_yaml),
                resume=str(last_checkpoint),
                workers=0,
            )
        else:
            pretrained_weights = ROOT / "yolo11n-obb.pt"
            model = YOLO(
                str(pretrained_weights)
                if pretrained_weights.is_file()
                else "yolo11n-obb.pt"
            )
            model.train(
                data=str(data_yaml),
                epochs=10,
                patience=20,
                imgsz=640,
                batch=4,
                workers=0,
                project=str(ROOT / "runs" / "obb"),
                name="helmet-vest",
                exist_ok=True,
            )


if __name__ == "__main__":
    main()
