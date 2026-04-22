import os
import sys
from typing import Tuple

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))


def init_particles(center: Tuple[float, float], num_particles: int = 260) -> np.ndarray:
    cx, cy = center
    particles = np.empty((num_particles, 4), dtype=np.float32)
    particles[:, 0] = np.random.normal(cx, 10, size=num_particles)
    particles[:, 1] = np.random.normal(cy, 10, size=num_particles)
    particles[:, 2] = np.random.normal(0, 1.2, size=num_particles)
    particles[:, 3] = np.random.normal(0, 1.2, size=num_particles)
    return particles


def run_webcam_tracking() -> None:
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise RuntimeError("Unable to access webcam.")

    ret, frame = cap.read()
    if not ret:
        cap.release()
        raise RuntimeError("Unable to read first webcam frame.")

    roi = cv2.selectROI("Select Object For Tracking", frame, False, False)
    cv2.destroyWindow("Select Object For Tracking")
    if roi == (0, 0, 0, 0):
        cap.release()
        return

    x, y, w, h = [int(v) for v in roi]
    target = frame[y : y + h, x : x + w]
    target_hsv = cv2.cvtColor(target, cv2.COLOR_BGR2HSV)
    target_hist = cv2.calcHist([target_hsv], [0, 1], None, [16, 16], [0, 180, 0, 256])
    cv2.normalize(target_hist, target_hist, 0, 1, cv2.NORM_MINMAX)

    center_x = x + w / 2
    center_y = y + h / 2
    particles = init_particles((center_x, center_y))
    window = (x, y, w, h)
    num_particles = particles.shape[0]
    weights = np.ones((num_particles,), dtype=np.float32) / num_particles

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
        back_proj = cv2.calcBackProject([hsv], [0, 1], target_hist, [0, 180, 0, 256], 1)
        back_proj = cv2.GaussianBlur(back_proj, (5, 5), 0)

        # Motion model with position + velocity states.
        particles[:, 0] += particles[:, 2] + np.random.normal(0, 6, size=num_particles).astype(np.float32)
        particles[:, 1] += particles[:, 3] + np.random.normal(0, 6, size=num_particles).astype(np.float32)
        particles[:, 2] += np.random.normal(0, 0.55, size=num_particles).astype(np.float32)
        particles[:, 3] += np.random.normal(0, 0.55, size=num_particles).astype(np.float32)
        particles[:, 0] = np.clip(particles[:, 0], 0, frame.shape[1] - 1)
        particles[:, 1] = np.clip(particles[:, 1], 0, frame.shape[0] - 1)

        particle_int = particles[:, :2].astype(np.int32)
        likelihoods = back_proj[particle_int[:, 1], particle_int[:, 0]].astype(np.float32) + 1.0
        weights = 0.7 * weights + 0.3 * likelihoods

        total_weight = np.sum(weights)
        if not np.isfinite(total_weight) or total_weight <= 1e-9:
            weights = np.ones((num_particles,), dtype=np.float32) / num_particles
        else:
            weights /= total_weight

        estimate_x = int(np.sum(particles[:, 0] * weights))
        estimate_y = int(np.sum(particles[:, 1] * weights))
        cv2.rectangle(
            frame,
            (estimate_x - w // 2, estimate_y - h // 2),
            (estimate_x + w // 2, estimate_y + h // 2),
            (0, 255, 0),
            2,
        )

        for px, py in particles[::5, :2].astype(int):
            cv2.circle(frame, (px, py), 1, (0, 0, 255), -1)

        term_crit = (cv2.TERM_CRITERIA_EPS | cv2.TERM_CRITERIA_COUNT, 10, 1)
        _, window = cv2.CamShift(back_proj, window, term_crit)
        pts = cv2.boxPoints(window)
        pts = np.intp(pts)
        cv2.polylines(frame, [pts], True, (255, 255, 0), 2)
        cv2.putText(frame, "Green: Particle Filter | Cyan: CamShift", (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)
        cv2.putText(frame, "Press Q or ESC to close", (10, 50), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (255, 255, 255), 2)

        cv2.imshow("P6 Particle Filter Tracking", frame)
        key = cv2.waitKey(30) & 0xFF
        if key == ord("q") or key == 27:
            break

        # Resample from high-weight hypotheses.
        selected = np.random.choice(np.arange(num_particles), size=num_particles, p=weights)
        particles = particles[selected]
        weights = np.ones((num_particles,), dtype=np.float32) / num_particles
        particles[:, 2:] *= 0.95

        # Keep CamShift window aligned with estimated center.
        window = (
            max(0, estimate_x - w // 2),
            max(0, estimate_y - h // 2),
            w,
            h,
        )

    cap.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    run_webcam_tracking()
