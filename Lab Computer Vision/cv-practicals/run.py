import argparse
import atexit
import importlib.util
import os
import subprocess
import sys
import time
from dataclasses import dataclass
from typing import Dict, List

from flask import Flask, jsonify, send_file, send_from_directory


ROOT_DIR = os.path.abspath(os.path.dirname(__file__))
PRACTICALS_DIR = os.path.join(ROOT_DIR, "practicals")
sys.path.append(PRACTICALS_DIR)
from shared_utils import download_if_missing
from pdf_export import generate_practical_codes_pdf

WEBCAM_PROCESSES: Dict[int, subprocess.Popen] = {}
DOWNLOADS_DIR = os.path.join(ROOT_DIR, "assets", "sample_inputs", "exports")


@dataclass
class Practical:
    id: int
    key: str
    title: str
    description: str
    script: str
    input_images: List[str]
    mode: str  # image | webcam
    run_function: str = "run"


PRACTICALS: Dict[int, Practical] = {
    1: Practical(1, "p1_contours", "Contours & Shape Detection", "Detect contours and classify geometric shapes using thresholding and edge-based methods.", "p1_contours/contour_shapes.py", ["shapes.png", "building.jpg"], "image"),
    2: Practical(2, "p2_graph_cut", "Graph Cut Segmentation", "Perform GrabCut segmentation with rectangle and mask initialization strategies.", "p2_graph_cut/main.py", ["fruits.jpg", "box.jpg"], "image"),
    3: Practical(3, "p3_mean_shift", "Mean Shift Segmentation", "Segment and smooth image regions using multiple mean-shift parameter combinations.", "p3_mean_shift/main.py", ["building.jpg", "fruits.jpg"], "image"),
    4: Practical(4, "p4_histogram_equalization", "Histogram Equalization", "Enhance contrast with global histogram equalization, CLAHE, and channel-wise methods.", "p4_histogram_equalization/main.py", ["people.jpg", "building.jpg"], "image"),
    5: Practical(5, "p5_color_edge_detection", "Color + Edge Detection", "Combine HSV color masking with Canny and Sobel edge extraction.", "p5_color_edge_detection/main.py", ["fruits.jpg", "people.jpg"], "image"),
    6: Practical(6, "p6_particle_filter_tracking", "Particle Filter Tracking", "Track selected object in webcam feed using particle filter and CamShift comparison.", "p6_particle_filter_tracking/main.py", [], "webcam", "run_webcam_tracking"),
    7: Practical(7, "p7_hand_gesture", "Hand Gesture Recognition", "Detect skin regions and estimate finger count from webcam hand contours.", "p7_hand_gesture/main.py", [], "webcam", "run_webcam_hand_gesture"),
    8: Practical(8, "p8_3d_object", "3D Object (Basic)", "Simulate a 3D cube projection with wireframe, filled faces, and axis overlay using generated canvas.", "p8_3d_object/main.py", [], "image"),
    9: Practical(9, "p9_smoothing_filter", "Smoothing Filters", "Compare average, Gaussian, median, and bilateral filtering techniques.", "p9_smoothing_filter/main.py", ["people.jpg", "building.jpg"], "image"),
    10: Practical(10, "p10_object_counting", "Object Counting", "Count objects using contour analysis, connected components, and distance transform.", "p10_object_counting/main.py", ["coins.jpg", "fruits.jpg"], "image"),
    11: Practical(11, "p11_human_counting", "Human Counting", "Estimate people count in webcam feed with HOG detector and motion segmentation.", "p11_human_counting/main.py", [], "webcam", "run_human_counting"),
}


def load_module(script_path: str):
    abs_script = os.path.join(PRACTICALS_DIR, script_path)
    spec = importlib.util.spec_from_file_location("cv_practical_module", abs_script)
    if spec is None or spec.loader is None:
        raise RuntimeError(f"Unable to load script: {abs_script}")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def run_for_dashboard(practical: Practical) -> List[str]:
    module = load_module(practical.script)
    run_fn = getattr(module, practical.run_function, None)
    if run_fn is None:
        raise RuntimeError(f"Run function '{practical.run_function}' not found.")
    run_fn()

    output_dir = os.path.join(ROOT_DIR, "assets", "sample_inputs", practical.key)
    if not os.path.exists(output_dir):
        return []
    return [f"/assets/sample_inputs/{practical.key}/{f}" for f in sorted(os.listdir(output_dir)) if f.endswith(".png")]


def run_webcam_background(practical: Practical) -> Dict[str, str]:
    if practical.mode != "webcam":
        raise RuntimeError("Background webcam runner can only be used for webcam practicals.")

    existing = WEBCAM_PROCESSES.get(practical.id)
    if existing is not None and existing.poll() is None:
        return {"status": "already_running", "message": "Live feed is already running for this practical."}

    for pid, process in list(WEBCAM_PROCESSES.items()):
        if process.poll() is None:
            process.terminate()
            WEBCAM_PROCESSES.pop(pid, None)

    script_path = os.path.join(PRACTICALS_DIR, practical.script)
    process = subprocess.Popen([sys.executable, script_path], cwd=PRACTICALS_DIR)
    WEBCAM_PROCESSES[practical.id] = process
    return {"status": "started", "message": "Live feed started successfully."}


def stop_webcam_practical(practical_id: int) -> Dict[str, str]:
    process = WEBCAM_PROCESSES.get(practical_id)
    if process is None or process.poll() is not None:
        WEBCAM_PROCESSES.pop(practical_id, None)
        return {"status": "not_running", "message": "Live feed is not running."}
    process.terminate()
    WEBCAM_PROCESSES.pop(practical_id, None)
    return {"status": "stopped", "message": "Live feed closed."}


def cleanup_webcam_processes() -> None:
    for practical_id, process in list(WEBCAM_PROCESSES.items()):
        if process.poll() is None:
            process.terminate()
        WEBCAM_PROCESSES.pop(practical_id, None)


def ensure_practical_inputs(practical: Practical) -> None:
    for image_name in practical.input_images:
        download_if_missing(image_name)


def run_cli(practical_number: int) -> None:
    practical = PRACTICALS.get(practical_number)
    if practical is None:
        available = ", ".join(str(k) for k in PRACTICALS.keys())
        raise ValueError(f"Invalid practical number. Available practicals: {available}")
    script_path = os.path.join(PRACTICALS_DIR, practical.script)
    subprocess.run([sys.executable, script_path], check=True)


def build_app() -> Flask:
    app = Flask(__name__, static_folder="web", static_url_path="/web")

    @app.get("/")
    def index():
        return send_from_directory(os.path.join(ROOT_DIR, "web"), "index.html")

    @app.get("/style.css")
    def css():
        return send_from_directory(os.path.join(ROOT_DIR, "web"), "style.css")

    @app.get("/script.js")
    def js():
        return send_from_directory(os.path.join(ROOT_DIR, "web"), "script.js")

    @app.get("/assets/<path:asset_path>")
    def assets(asset_path: str):
        return send_from_directory(os.path.join(ROOT_DIR, "assets"), asset_path)

    @app.get("/downloads/<path:file_name>")
    def downloads(file_name: str):
        return send_file(os.path.join(DOWNLOADS_DIR, file_name), as_attachment=True)

    @app.get("/api/practicals")
    def practicals():
        payload = []
        for _, p in sorted(PRACTICALS.items()):
            ensure_practical_inputs(p)
            payload.append(
                {
                    "id": p.id,
                    "key": p.key,
                    "title": p.title,
                    "description": p.description,
                    "input_images": [f"/assets/images/{name}" for name in p.input_images],
                    "mode": p.mode,
                }
            )
        return jsonify(payload)

    @app.post("/api/run/<int:practical_id>")
    def run_practical(practical_id: int):
        practical = PRACTICALS.get(practical_id)
        if practical is None:
            return jsonify({"ok": False, "error": "Practical not found"}), 404

        try:
            if practical.mode == "webcam":
                result = run_webcam_background(practical)
                return jsonify(
                    {
                        "ok": True,
                        "mode": practical.mode,
                        "execution_ms": 0,
                        "output_count": 0,
                        "output_images": [],
                        "live_status": result["status"],
                        "message": result["message"],
                    }
                )

            started = time.perf_counter()
            output_images = run_for_dashboard(practical)
            elapsed_ms = int((time.perf_counter() - started) * 1000)
            return jsonify(
                {
                    "ok": True,
                    "output_images": output_images,
                    "mode": practical.mode,
                    "execution_ms": elapsed_ms,
                    "output_count": len(output_images),
                }
            )
        except Exception as exc:
            return jsonify({"ok": False, "error": str(exc)}), 500

    @app.post("/api/stop/<int:practical_id>")
    def stop_practical(practical_id: int):
        practical = PRACTICALS.get(practical_id)
        if practical is None:
            return jsonify({"ok": False, "error": "Practical not found"}), 404
        if practical.mode != "webcam":
            return jsonify({"ok": False, "error": "Stop is only available for webcam practicals."}), 400

        status = stop_webcam_practical(practical_id)
        return jsonify({"ok": True, "live_status": status["status"], "message": status["message"]})

    @app.post("/api/export/practical-codes-pdf")
    def export_practical_codes_pdf():
        try:
            output_path = generate_practical_codes_pdf(PRACTICALS_DIR, DOWNLOADS_DIR)
            return jsonify(
                {
                    "ok": True,
                    "download_url": f"/downloads/{os.path.basename(output_path)}",
                    "message": "Practical code PDF generated successfully.",
                }
            )
        except Exception as exc:
            return jsonify({"ok": False, "error": str(exc)}), 500

    return app


def main() -> None:
    parser = argparse.ArgumentParser(description="Computer Vision Practical Lab Runner")
    parser.add_argument("practical_number", nargs="?", type=int, help="Practical number to run (1-11)")
    parser.add_argument("--web", action="store_true", help="Start dashboard server")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=5000)
    args = parser.parse_args()

    if args.web:
        app = build_app()
        app.run(host=args.host, port=args.port, debug=False)
        return

    if args.practical_number is None:
        parser.print_help()
        return

    run_cli(args.practical_number)


if __name__ == "__main__":
    atexit.register(cleanup_webcam_processes)
    main()
