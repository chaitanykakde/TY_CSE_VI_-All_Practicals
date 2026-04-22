import os
import sys
from typing import List, Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from shared_utils import save_outputs, show_results


def project_points(points_3d: np.ndarray, angle: float, tx: int = 0, ty: int = 0) -> np.ndarray:
    rot_y = np.array(
        [
            [np.cos(angle), 0, np.sin(angle)],
            [0, 1, 0],
            [-np.sin(angle), 0, np.cos(angle)],
        ]
    )
    rotated = points_3d @ rot_y.T
    projected = rotated[:, :2] * 120 + np.array([220 + tx, 220 + ty])
    return projected.astype(int)


def draw_cube(canvas: np.ndarray, projected: np.ndarray, color: Tuple[int, int, int], thickness: int = 2) -> np.ndarray:
    edges = [
        (0, 1), (1, 2), (2, 3), (3, 0),
        (4, 5), (5, 6), (6, 7), (7, 4),
        (0, 4), (1, 5), (2, 6), (3, 7),
    ]
    for a, b in edges:
        cv2.line(canvas, tuple(projected[a]), tuple(projected[b]), color, thickness)
    return canvas


def make_canvas() -> np.ndarray:
    canvas = np.full((450, 450, 3), 240, dtype=np.uint8)
    for y in range(0, 451, 30):
        cv2.line(canvas, (0, y), (450, y), (220, 220, 220), 1)
    for x in range(0, 451, 30):
        cv2.line(canvas, (x, 0), (x, 450), (220, 220, 220), 1)
    cv2.rectangle(canvas, (0, 340), (450, 450), (225, 230, 238), -1)
    return canvas


def render_cube_variants(base: np.ndarray, cube_points: np.ndarray) -> List[Tuple[str, np.ndarray]]:
    proj1 = project_points(cube_points, angle=np.pi / 8)
    wire_cube = draw_cube(base.copy(), proj1, (0, 255, 255), 2)

    proj2 = project_points(cube_points, angle=np.pi / 4, tx=10, ty=-10)
    filled_cube = base.copy()
    cv2.fillConvexPoly(filled_cube, proj2[:4], (120, 80, 200))
    cv2.fillConvexPoly(filled_cube, proj2[4:], (80, 180, 220))
    filled_cube = draw_cube(filled_cube, proj2, (255, 255, 255), 2)

    axis_cube = base.copy()
    origin = (220, 220)
    cv2.arrowedLine(axis_cube, origin, (340, 220), (0, 0, 255), 2)
    cv2.arrowedLine(axis_cube, origin, (220, 100), (0, 255, 0), 2)
    cv2.arrowedLine(axis_cube, origin, (160, 280), (255, 0, 0), 2)
    cv2.putText(axis_cube, "X", (345, 220), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)
    cv2.putText(axis_cube, "Y", (220, 90), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
    cv2.putText(axis_cube, "Z", (150, 290), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (255, 0, 0), 2)
    axis_cube = draw_cube(axis_cube, proj1, (0, 255, 255), 2)

    return [
        ("original_scene", base),
        ("wireframe_cube", wire_cube),
        ("filled_cube", filled_cube),
        ("cube_with_axes", axis_cube),
    ]


def run() -> List[Tuple[str, np.ndarray]]:
    cube_points = np.array(
        [
            [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
            [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
        ],
        dtype=np.float32,
    )
    base = make_canvas()
    results = render_cube_variants(base, cube_points)
    save_outputs("p8_3d_object", results)
    return results


if __name__ == "__main__":
    show_results("P8 3D Object", run())
