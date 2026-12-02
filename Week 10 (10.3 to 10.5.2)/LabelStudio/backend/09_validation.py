import importlib.util
import random
import tempfile
from pathlib import Path

from ultralytics import YOLO


ROOT = Path(__file__).resolve().parent
MODEL_PATH = ROOT / "runs" / "obb" / "helmet-vest" / "weights" / "best.pt"
TRAINING_SCRIPT = ROOT / "06_training.py"


def load_dataset_preparer():
    spec = importlib.util.spec_from_file_location("training_script", TRAINING_SCRIPT)
    if spec is None or spec.loader is None:
        raise ImportError(f"Could not load dataset preparation from {TRAINING_SCRIPT}")
    training_script = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(training_script)
    return training_script.prepare_dataset


def main():
    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            f"Trained OBB weights not found: {MODEL_PATH}. "
            "Run 06_training.py first and let it finish."
        )

    prepare_dataset = load_dataset_preparer()
    with tempfile.TemporaryDirectory(prefix="helmet-vest-validation-") as temp_dir:
        data_yaml, _, _ = prepare_dataset(Path(temp_dir))
        model = YOLO(str(MODEL_PATH))
        metrics = model.val(
            data=str(data_yaml),
            project=str(ROOT / "runs" / "obb"),
            name="validation-helmet-vest",
            exist_ok=True,
        )
        print(metrics.box.map)
        print(metrics.box.map50)
        print(metrics.box.map75)
        print(metrics.box.maps)

        validation_dir = Path(temp_dir) / "images" / "val"
        images = [
            image
            for image in validation_dir.iterdir()
            if image.suffix.lower() in {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
        ]
        if images:
            image_path = random.choice(images)
            print(f"Predicting on random validation: {image_path}")
            results = model.predict(
                source=str(image_path),
                save=True,
                project=str(ROOT / "runs" / "obb"),
                name="predict-validation",
                exist_ok=True,
            )
            results[0].show()
        else:
            print("No images found in validation set.")


if __name__ == "__main__":
    main()
