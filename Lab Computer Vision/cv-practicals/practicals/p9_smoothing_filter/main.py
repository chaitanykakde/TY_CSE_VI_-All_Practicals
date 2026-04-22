import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from shared_utils import ensure_two_images, load_images, save_outputs, show_results


def average_filter(image: np.ndarray) -> np.ndarray:
    return cv2.blur(image, (9, 9))


def gaussian_filter(image: np.ndarray) -> np.ndarray:
    return cv2.GaussianBlur(image, (9, 9), 1.8)


def median_filter(image: np.ndarray) -> np.ndarray:
    return cv2.medianBlur(image, 9)


def bilateral_filter(image: np.ndarray) -> np.ndarray:
    return cv2.bilateralFilter(image, d=11, sigmaColor=75, sigmaSpace=75)


def run() -> List[Tuple[str, np.ndarray]]:
    input_files = ["people.jpg", "building.jpg"]
    ensure_two_images(*input_files)
    results: List[Tuple[str, np.ndarray]] = []
    for image_key, image in load_images(input_files):
        results.extend(
            [
                (f"{image_key}_original", image),
                (f"{image_key}_average_filter", average_filter(image)),
                (f"{image_key}_gaussian_filter", gaussian_filter(image)),
                (f"{image_key}_median_filter", median_filter(image)),
                (f"{image_key}_bilateral_filter", bilateral_filter(image)),
            ]
        )
    save_outputs("p9_smoothing_filter", results)
    return results


if __name__ == "__main__":
    show_results("P9 Smoothing Filters", run())
