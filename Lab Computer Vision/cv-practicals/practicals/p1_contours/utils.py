import cv2
import numpy as np


def detect_shape(contour: np.ndarray) -> str:
    perimeter = cv2.arcLength(contour, True)
    approx = cv2.approxPolyDP(contour, 0.04 * perimeter, True)
    vertices = len(approx)
    if vertices == 3:
        return "Triangle"
    if vertices == 4:
        x, y, w, h = cv2.boundingRect(approx)
        ratio = w / float(h)
        return "Square" if 0.95 <= ratio <= 1.05 else "Rectangle"
    if vertices > 6:
        return "Circle"
    return "Polygon"
