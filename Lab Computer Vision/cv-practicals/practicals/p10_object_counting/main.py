import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from shared_utils import ensure_two_images, load_images, save_outputs, show_results


def count_by_contours(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    blurred = cv2.GaussianBlur(gray, (5, 5), 0)
    _, thresh = cv2.threshold(blurred, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    contours, _ = cv2.findContours(thresh, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    output = image.copy()
    count = 0
    for contour in contours:
        if cv2.contourArea(contour) < 150:
            continue
        count += 1
        x, y, w, h = cv2.boundingRect(contour)
        cv2.rectangle(output, (x, y), (x + w, y + h), (0, 255, 0), 2)
    cv2.putText(output, f"Contour Count: {count}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 255), 2)
    return output


def count_by_connected_components(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(thresh, connectivity=8)

    output = image.copy()
    valid_count = 0
    for i in range(1, num_labels):
        x, y, w, h, area = stats[i]
        if area < 120:
            continue
        valid_count += 1
        cv2.rectangle(output, (x, y), (x + w, y + h), (255, 0, 0), 2)
    cv2.putText(output, f"CC Count: {valid_count}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (255, 255, 0), 2)
    return output


def count_with_distance_transform(image: np.ndarray) -> np.ndarray:
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)
    dist = cv2.distanceTransform(thresh, cv2.DIST_L2, 5)
    _, sure_fg = cv2.threshold(dist, 0.45 * dist.max(), 255, 0)
    sure_fg = np.uint8(sure_fg)
    contours, _ = cv2.findContours(sure_fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

    output = image.copy()
    count = 0
    for contour in contours:
        if cv2.contourArea(contour) < 90:
            continue
        count += 1
        cv2.drawContours(output, [contour], -1, (0, 0, 255), 2)
    cv2.putText(output, f"DT Count: {count}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 0, 255), 2)
    return output


def run() -> List[Tuple[str, np.ndarray]]:
    input_files = ["coins.jpg", "fruits.jpg"]
    ensure_two_images(*input_files)
    results: List[Tuple[str, np.ndarray]] = []
    for image_key, image in load_images(input_files):
        results.extend(
            [
                (f"{image_key}_original", image),
                (f"{image_key}_count_by_contours", count_by_contours(image)),
                (f"{image_key}_count_by_components", count_by_connected_components(image)),
                (f"{image_key}_count_by_distance_transform", count_with_distance_transform(image)),
            ]
        )
    save_outputs("p10_object_counting", results)
    return results


if __name__ == "__main__":
    show_results("P10 Object Counting", run())
