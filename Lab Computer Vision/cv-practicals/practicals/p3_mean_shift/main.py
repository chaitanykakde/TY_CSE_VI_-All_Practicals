import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from shared_utils import ensure_two_images, load_images, save_outputs, show_results


def mean_shift_soft(image: np.ndarray) -> np.ndarray:
    return cv2.pyrMeanShiftFiltering(image, sp=15, sr=25)


def mean_shift_strong(image: np.ndarray) -> np.ndarray:
    return cv2.pyrMeanShiftFiltering(image, sp=35, sr=45)


def mean_shift_plus_edges(image: np.ndarray) -> np.ndarray:
    shifted = mean_shift_soft(image)
    gray = cv2.cvtColor(shifted, cv2.COLOR_BGR2GRAY)
    edges = cv2.Canny(gray, 60, 140)
    edge_colored = cv2.cvtColor(edges, cv2.COLOR_GRAY2BGR)
    return cv2.addWeighted(shifted, 0.8, edge_colored, 0.2, 0)


def run() -> List[Tuple[str, np.ndarray]]:
    input_files = ["building.jpg", "fruits.jpg"]
    ensure_two_images(*input_files)
    results: List[Tuple[str, np.ndarray]] = []
    for image_key, image in load_images(input_files):
        results.extend(
            [
                (f"{image_key}_original", image),
                (f"{image_key}_mean_shift_soft", mean_shift_soft(image)),
                (f"{image_key}_mean_shift_strong", mean_shift_strong(image)),
                (f"{image_key}_mean_shift_edges", mean_shift_plus_edges(image)),
            ]
        )
    save_outputs("p3_mean_shift", results)
    return results


if __name__ == "__main__":
    show_results("P3 Mean Shift", run())
