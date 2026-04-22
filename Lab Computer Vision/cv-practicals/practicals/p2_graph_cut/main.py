import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from shared_utils import ensure_two_images, load_images, save_outputs, show_results


def grabcut_rectangle(image: np.ndarray) -> np.ndarray:
    mask = np.zeros(image.shape[:2], np.uint8)
    bgd_model = np.zeros((1, 65), np.float64)
    fgd_model = np.zeros((1, 65), np.float64)
    rect = (15, 15, image.shape[1] - 30, image.shape[0] - 30)
    cv2.grabCut(image, mask, rect, bgd_model, fgd_model, 5, cv2.GC_INIT_WITH_RECT)
    output_mask = np.where((mask == 2) | (mask == 0), 0, 1).astype("uint8")
    return image * output_mask[:, :, np.newaxis]


def grabcut_with_seed_mask(image: np.ndarray) -> np.ndarray:
    initial_mask = np.zeros(image.shape[:2], np.uint8)
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    _, thresh = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    initial_mask[thresh == 0] = cv2.GC_BGD
    initial_mask[thresh > 0] = cv2.GC_PR_FGD

    bgd_model = np.zeros((1, 65), np.float64)
    fgd_model = np.zeros((1, 65), np.float64)
    cv2.grabCut(image, initial_mask, None, bgd_model, fgd_model, 5, cv2.GC_INIT_WITH_MASK)
    output_mask = np.where((initial_mask == 2) | (initial_mask == 0), 0, 1).astype("uint8")
    return image * output_mask[:, :, np.newaxis]


def graphcut_contour_overlay(image: np.ndarray) -> np.ndarray:
    segmented = grabcut_rectangle(image)
    gray = cv2.cvtColor(segmented, cv2.COLOR_BGR2GRAY)
    contours, _ = cv2.findContours(gray, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    output = image.copy()
    cv2.drawContours(output, contours, -1, (0, 255, 255), 2)
    return output


def run() -> List[Tuple[str, np.ndarray]]:
    input_files = ["fruits.jpg", "box.jpg"]
    ensure_two_images(*input_files)
    results: List[Tuple[str, np.ndarray]] = []
    for image_key, image in load_images(input_files):
        results.extend(
            [
                (f"{image_key}_original", image),
                (f"{image_key}_grabcut_rect", grabcut_rectangle(image)),
                (f"{image_key}_grabcut_seed_mask", grabcut_with_seed_mask(image)),
                (f"{image_key}_graphcut_contour_overlay", graphcut_contour_overlay(image)),
            ]
        )
    save_outputs("p2_graph_cut", results)
    return results


if __name__ == "__main__":
    show_results("P2 Graph Cut", run())
