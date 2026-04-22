import glob
import os
import urllib.request
from typing import Dict, List, Tuple

import cv2
import numpy as np


ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ASSETS_DIR = os.path.join(ROOT_DIR, "assets", "images")
OUTPUT_DIR = os.path.join(ROOT_DIR, "assets", "sample_inputs")


SAMPLE_IMAGES: Dict[str, List[str]] = {
    "shapes.png": [
        "https://raw.githubusercontent.com/opencv/opencv/master/samples/data/smarties.png",
    ],
    "people.jpg": [
        "https://raw.githubusercontent.com/opencv/opencv/master/samples/data/pic3.png",
    ],
    "fruits.jpg": [
        "https://raw.githubusercontent.com/opencv/opencv/master/samples/data/fruits.jpg",
    ],
    "building.jpg": [
        "https://raw.githubusercontent.com/opencv/opencv/master/samples/data/building.jpg",
    ],
    "hand.jpg": [
        "https://raw.githubusercontent.com/opencv/opencv/master/samples/data/lena.jpg",
    ],
    "coins.jpg": [
        "https://raw.githubusercontent.com/opencv/opencv/master/samples/data/smarties.png",
    ],
    "box.jpg": [
        "https://raw.githubusercontent.com/opencv/opencv/master/samples/data/box.png",
    ],
}


def ensure_dir(path: str) -> None:
    os.makedirs(path, exist_ok=True)


def download_if_missing(file_name: str) -> str:
    ensure_dir(ASSETS_DIR)
    file_path = os.path.join(ASSETS_DIR, file_name)
    if os.path.exists(file_path):
        return file_path

    urls = SAMPLE_IMAGES[file_name]
    last_error = None
    for url in urls:
        try:
            urllib.request.urlretrieve(url, file_path)
            return file_path
        except Exception as exc:  # pragma: no cover - network fallback path
            last_error = exc
    raise RuntimeError(f"Unable to download sample image '{file_name}': {last_error}")


def ensure_two_images(img1: str, img2: str) -> Tuple[str, str]:
    return download_if_missing(img1), download_if_missing(img2)


def load_image(file_name: str) -> np.ndarray:
    image_path = download_if_missing(file_name)
    image = cv2.imread(image_path)
    if image is None:
        raise RuntimeError(f"Unable to load image: {image_path}")
    return image


def practical_output_dir(practical_name: str) -> str:
    output_path = os.path.join(ROOT_DIR, "assets", "sample_inputs", practical_name)
    ensure_dir(output_path)
    return output_path


def save_outputs(practical_name: str, images: List[Tuple[str, np.ndarray]]) -> List[str]:
    output_path = practical_output_dir(practical_name)
    for old_file in glob.glob(os.path.join(output_path, "*.png")):
        os.remove(old_file)
    saved_paths: List[str] = []
    for name, img in images:
        file_path = os.path.join(output_path, f"{name}.png")
        cv2.imwrite(file_path, img)
        saved_paths.append(file_path)
    return saved_paths


def load_images(file_names: List[str]) -> List[Tuple[str, np.ndarray]]:
    loaded_images: List[Tuple[str, np.ndarray]] = []
    for file_name in file_names:
        loaded_images.append((os.path.splitext(file_name)[0], load_image(file_name)))
    return loaded_images


def show_results(window_prefix: str, images: List[Tuple[str, np.ndarray]]) -> None:
    for name, image in images:
        cv2.imshow(f"{window_prefix} - {name}", image)
    cv2.waitKey(0)
    cv2.destroyAllWindows()
