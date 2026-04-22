import os
import sys

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))


def count_fingers(contour: np.ndarray, drawing: np.ndarray) -> int:
    hull = cv2.convexHull(contour, returnPoints=False)
    if hull is None or len(hull) < 3:
        return 0

    defects = cv2.convexityDefects(contour, hull)
    if defects is None:
        return 0

    finger_count = 0
    for i in range(defects.shape[0]):
        s, e, f, d = defects[i, 0]
        start = tuple(contour[s][0])
        end = tuple(contour[e][0])
        far = tuple(contour[f][0])

        a = np.linalg.norm(np.array(end) - np.array(start))
        b = np.linalg.norm(np.array(far) - np.array(start))
        c = np.linalg.norm(np.array(end) - np.array(far))
        angle = np.degrees(np.arccos((b**2 + c**2 - a**2) / (2 * b * c + 1e-6)))

        if angle < 90 and d > 6000:
            finger_count += 1
            cv2.circle(drawing, far, 5, (255, 0, 255), -1)
            cv2.line(drawing, start, end, (0, 255, 0), 2)
    return finger_count + 1 if finger_count > 0 else 0


def run_webcam_hand_gesture() -> None:
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise RuntimeError("Unable to access webcam.")

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        frame = cv2.flip(frame, 1)
        roi = frame[60:360, 60:360]
        hsv = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV)
        ycrcb = cv2.cvtColor(roi, cv2.COLOR_BGR2YCrCb)

        hsv_mask = cv2.inRange(hsv, np.array([0, 20, 40]), np.array([25, 255, 255]))
        ycrcb_mask = cv2.inRange(ycrcb, np.array([0, 133, 77]), np.array([255, 173, 127]))
        skin_mask = cv2.bitwise_and(hsv_mask, ycrcb_mask)
        skin_mask = cv2.GaussianBlur(skin_mask, (5, 5), 0)
        _, skin_mask = cv2.threshold(skin_mask, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)

        contours, _ = cv2.findContours(skin_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        drawing = roi.copy()
        finger_count = 0
        if contours:
            largest = max(contours, key=cv2.contourArea)
            if cv2.contourArea(largest) > 2500:
                cv2.drawContours(drawing, [largest], -1, (255, 255, 0), 2)
                finger_count = count_fingers(largest, drawing)

        cv2.rectangle(frame, (60, 60), (360, 360), (0, 255, 0), 2)
        cv2.putText(frame, f"Detected Fingers: {finger_count}", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 255), 2)
        cv2.putText(frame, "Press Q or ESC to close", (20, 390), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)
        frame[60:360, 60:360] = drawing

        cv2.imshow("P7 Hand Gesture - Main", frame)
        cv2.imshow("P7 Hand Gesture - Skin Mask", skin_mask)
        key = cv2.waitKey(30) & 0xFF
        if key == ord("q") or key == 27:
            break

    cap.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    run_webcam_hand_gesture()
