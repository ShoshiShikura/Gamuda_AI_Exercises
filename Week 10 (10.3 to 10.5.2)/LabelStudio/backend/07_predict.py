import argparse
from collections import Counter
from pathlib import Path

from ultralytics import YOLO


ROOT = Path(__file__).resolve().parent
MODEL_PATH = ROOT / "runs" / "obb" / "helmet-vest" / "weights" / "best.pt"
DEFAULT_IMAGE_DIR = ROOT / "construction-ppe" / "images" / "val"
OUTPUT_DIR = ROOT / "runs" / "obb"


def main():
    parser = argparse.ArgumentParser(
        description="Run Helmet/Vest oriented-bounding-box predictions."
    )
    parser.add_argument(
        "image",
        nargs="?",
        type=Path,
        help="Image to predict on. Defaults to an image from construction-ppe/images/val.",
    )
    args = parser.parse_args()

    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            f"Trained OBB weights not found: {MODEL_PATH}. "
            "Run 06_training.py first and let it finish."
        )

    if args.image is None:
        validation_images = sorted(
            image
            for image in DEFAULT_IMAGE_DIR.iterdir()
            if image.is_file() and image.suffix.lower() in {".jpg", ".jpeg", ".png"}
        ) if DEFAULT_IMAGE_DIR.is_dir() else []
        if not validation_images:
            raise FileNotFoundError(
                f"No default prediction images found in {DEFAULT_IMAGE_DIR}. "
                "Pass an image path to this script."
            )
        image_path = validation_images[0]
    else:
        image_path = args.image.expanduser().resolve()
        if not image_path.is_file():
            raise FileNotFoundError(f"Image file not found: {image_path}")

    model = YOLO(str(MODEL_PATH))
    print(f"Model: {MODEL_PATH}")
    print(f"Image: {image_path}")
    results = model.predict(
        source=str(image_path),
        save=True,
        project=str(OUTPUT_DIR),
        name="predict-helmet-vest",
        exist_ok=True,
    )

    for result in results:
        if result.obb is None or len(result.obb) == 0:
            print("No Helmet or Vest detections.")
        else:
            detected = Counter(
                model.names[int(class_id)]
                for class_id in result.obb.cls.tolist()
            )
            print(
                "Detections: "
                + ", ".join(
                    f"{name}: {count}" for name, count in sorted(detected.items())
                )
            )
        result.show()


if __name__ == "__main__":
    main()
