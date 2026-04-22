import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
sys.path.append(os.path.abspath(os.path.dirname(__file__)))
from shared_utils import ensure_two_images, load_images, save_outputs, show_results

from utils import detect_shape


def implementation_threshold(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    _, binary = cv2.threshold(gray, 120, 255, cv2.THRESH_BINARY_INV)
    contours, _ = cv2.findContours(binary, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    output = image.copy()
    for contour in contours:
        if cv2.contourArea(contour) < 30:
            continue
        shape = detect_shape(contour)
        x, y, w, h = cv2.boundingRect(contour)
        cv2.drawContours(output, [contour], -1, (0, 255, 0), 2)
        cv2.putText(output, shape, (x, y - 5), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 255), 2)
    return output


def implementation_canny(image: np.ndarray) -> np.ndarray:
    blurred = cv2.GaussianBlur(image, (5, 5), 0)
    edges = cv2.Canny(blurred, 60, 150)
    contours, _ = cv2.findContours(edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    output = image.copy()
    for contour in contours:
        if cv2.contourArea(contour) < 30:
            continue
        shape = detect_shape(contour)
        x, y, w, h = cv2.boundingRect(contour)
        cv2.drawContours(output, [contour], -1, (255, 0, 0), 2)
        cv2.putText(output, shape, (x, y + h + 15), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 255, 255), 2)
    return output


def implementation_adaptive(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    adaptive = cv2.adaptiveThreshold(
        gray, 255, cv2.ADAPTIVE_THRESH_GAUSSIAN_C, cv2.THRESH_BINARY_INV, 21, 7
    )
    contours, _ = cv2.findContours(adaptive, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)

    output = image.copy()
    for contour in contours:
        if cv2.contourArea(contour) < 70:
            continue
        shape = detect_shape(contour)
        x, y, _, _ = cv2.boundingRect(contour)
        cv2.drawContours(output, [contour], -1, (255, 255, 0), 2)
        cv2.putText(output, shape, (x, y), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 0, 255), 2)
    return output


def run() -> List[Tuple[str, np.ndarray]]:
    input_files = ["shapes.png", "building.jpg"]
    ensure_two_images(*input_files)
    outputs: List[Tuple[str, np.ndarray]] = []
    for image_key, image in load_images(input_files):
        outputs.extend(
            [
                (f"{image_key}_original", image),
                (f"{image_key}_threshold_shapes", implementation_threshold(image)),
                (f"{image_key}_canny_shapes", implementation_canny(image)),
                (f"{image_key}_adaptive_shapes", implementation_adaptive(image)),
            ]
        )
    save_outputs("p1_contours", outputs)
    return outputs


if __name__ == "__main__":
    results = run()
    show_results("P1 Contours", results)
