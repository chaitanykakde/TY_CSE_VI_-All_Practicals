import os
import sys

import cv2
import numpy as np

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))


def run_human_counting() -> None:
    hog = cv2.HOGDescriptor()
    hog.setSVMDetector(cv2.HOGDescriptor_getDefaultPeopleDetector())

    bg_subtractor = cv2.createBackgroundSubtractorMOG2(history=500, varThreshold=25, detectShadows=False)
    cap = cv2.VideoCapture(0)
    if not cap.isOpened():
        raise RuntimeError("Unable to access webcam.")

    while True:
        ret, frame = cap.read()
        if not ret:
            break

        display = frame.copy()
        boxes, _ = hog.detectMultiScale(frame, winStride=(8, 8), padding=(8, 8), scale=1.05)
        hog_count = 0
        for (x, y, w, h) in boxes:
            if w * h < 8000:
                continue
            hog_count += 1
            cv2.rectangle(display, (x, y), (x + w, y + h), (0, 255, 0), 2)

        fg_mask = bg_subtractor.apply(frame)
        fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
        contours, _ = cv2.findContours(fg_mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        moving_count = 0
        for contour in contours:
            if cv2.contourArea(contour) < 3500:
                continue
            moving_count += 1
            x, y, w, h = cv2.boundingRect(contour)
            cv2.rectangle(display, (x, y), (x + w, y + h), (255, 255, 0), 2)

        cv2.putText(display, f"HOG Count: {hog_count}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.75, (0, 255, 0), 2)
        cv2.putText(display, f"Motion Count: {moving_count}", (10, 60), cv2.FONT_HERSHEY_SIMPLEX, 0.75, (255, 255, 0), 2)
        cv2.putText(display, "Press Q or ESC to close", (10, 90), cv2.FONT_HERSHEY_SIMPLEX, 0.65, (255, 255, 255), 2)
        cv2.imshow("P11 Human Counting - Webcam", display)
        cv2.imshow("P11 Human Counting - Foreground Mask", fg_mask)

        key = cv2.waitKey(30) & 0xFF
        if key == ord("q") or key == 27:
            break

    cap.release()
    cv2.destroyAllWindows()


if __name__ == "__main__":
    run_human_counting()
