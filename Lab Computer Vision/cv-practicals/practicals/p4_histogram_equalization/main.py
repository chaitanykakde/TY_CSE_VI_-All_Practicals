import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from shared_utils import ensure_two_images, load_images, save_outputs, show_results


def global_equalization(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    equalized = cv2.equalizeHist(gray)
    return cv2.cvtColor(equalized, cv2.COLOR_GRAY2BGR)


def clahe_equalization(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    clahe = cv2.createCLAHE(clipLimit=2.5, tileGridSize=(8, 8))
    output = clahe.apply(gray)
    return cv2.cvtColor(output, cv2.COLOR_GRAY2BGR)


def y_channel_equalization(image: np.ndarray) -> np.ndarray:
    ycrcb = cv2.cvtColor(image, cv2.COLOR_BGR2YCrCb)
    ycrcb[:, :, 0] = cv2.equalizeHist(ycrcb[:, :, 0])
    return cv2.cvtColor(ycrcb, cv2.COLOR_YCrCb2BGR)


def run() -> List[Tuple[str, np.ndarray]]:
    input_files = ["people.jpg", "building.jpg"]
    ensure_two_images(*input_files)
    results: List[Tuple[str, np.ndarray]] = []
    for image_key, image in load_images(input_files):
        results.extend(
            [
                (f"{image_key}_original", image),
                (f"{image_key}_global_hist_eq", global_equalization(image)),
                (f"{image_key}_clahe", clahe_equalization(image)),
                (f"{image_key}_y_channel_eq", y_channel_equalization(image)),
            ]
        )
    save_outputs("p4_histogram_equalization", results)
    return results


if __name__ == "__main__":
    show_results("P4 Histogram Equalization", run())
