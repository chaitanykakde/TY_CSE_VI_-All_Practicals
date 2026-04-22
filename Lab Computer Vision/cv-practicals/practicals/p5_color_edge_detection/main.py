import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from shared_utils import ensure_two_images, load_images, save_outputs, show_results


def hsv_color_detection(image: np.ndarray) -> np.ndarray:
    hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
    lower_blue = np.array([90, 60, 40])
    upper_blue = np.array([140, 255, 255])
    mask = cv2.inRange(hsv, lower_blue, upper_blue)
    return cv2.bitwise_and(image, image, mask=mask)


def canny_edges(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    edges = cv2.Canny(blurred, 80, 180)
    return cv2.cvtColor(edges, cv2.COLOR_GRAY2BGR)


def sobel_gradient(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    sobel_x = cv2.Sobel(gray, cv2.CV_64F, 1, 0, ksize=3)
    sobel_y = cv2.Sobel(gray, cv2.CV_64F, 0, 1, ksize=3)
    magnitude = cv2.magnitude(sobel_x, sobel_y)
    normalized = np.uint8(255 * magnitude / (magnitude.max() + 1e-6))
    return cv2.applyColorMap(normalized, cv2.COLORMAP_JET)


def run() -> List[Tuple[str, np.ndarray]]:
    input_files = ["fruits.jpg", "people.jpg"]
    ensure_two_images(*input_files)
    results: List[Tuple[str, np.ndarray]] = []
    for image_key, image in load_images(input_files):
        results.extend(
            [
                (f"{image_key}_original", image),
                (f"{image_key}_hsv_color_detection", hsv_color_detection(image)),
                (f"{image_key}_canny_edges", canny_edges(image)),
                (f"{image_key}_sobel_gradient", sobel_gradient(image)),
            ]
        )
    save_outputs("p5_color_edge_detection", results)
    return results


if __name__ == "__main__":
    show_results("P5 Color + Edge", run())
