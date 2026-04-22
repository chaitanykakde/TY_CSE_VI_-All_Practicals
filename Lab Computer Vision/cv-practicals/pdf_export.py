import os
from datetime import datetime
from typing import List, Tuple

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas


def sort_practical_files(practical_name: str, python_files: List[str]) -> List[str]:
    file_names = [os.path.basename(path) for path in python_files]
    manual_priority = {
        "p1_contours": ["contour_shapes.py", "utils.py", "contour_basic.py", "main.py"],
    }
    if practical_name in manual_priority:
        priority_map = {name: idx for idx, name in enumerate(manual_priority[practical_name])}
        return sorted(
            python_files,
            key=lambda path: (priority_map.get(os.path.basename(path), 999), os.path.basename(path)),
        )

    if "main.py" in file_names:
        return sorted(python_files, key=lambda path: (0 if os.path.basename(path) != "main.py" else 1, os.path.basename(path)))
    return sorted(python_files, key=lambda path: os.path.basename(path))


def collect_practical_py_files(practicals_dir: str) -> List[Tuple[str, List[str]]]:
    practical_groups: List[Tuple[str, List[str]]] = []
    for practical_name in sorted(os.listdir(practicals_dir)):
        practical_path = os.path.join(practicals_dir, practical_name)
        if not os.path.isdir(practical_path):
            continue
        python_files = [
            os.path.join(practical_path, name)
            for name in sorted(os.listdir(practical_path))
            if name.endswith(".py")
        ]
        if python_files:
            ordered_files = sort_practical_files(practical_name, python_files)
            practical_groups.append((practical_name, ordered_files))
    return practical_groups


def draw_practical_header(
    c: canvas.Canvas,
    practical_name: str,
    top_margin: float,
    left_margin: int,
    practical_files: List[str],
) -> float:
    c.setFont("Helvetica-Bold", 12)
    c.drawString(left_margin, top_margin, f"Practical: {practical_name}")
    c.setFont("Helvetica", 8)
    c.drawString(left_margin, top_margin - 12, "Computer Vision Practical Code Export - All Python Files")
    c.setFont("Helvetica-Oblique", 7)
    c.drawString(left_margin, top_margin - 21, "Note: Each practical starts on a new page. Files continue in remaining page space.")
    c.setFont("Helvetica-Bold", 7)
    joined = ", ".join(practical_files)
    c.drawString(left_margin, top_margin - 30, f"Files included: {joined}")
    return top_margin - 42


def draw_file_header(c: canvas.Canvas, file_path: str, y: float, left_margin: int) -> float:
    c.setFont("Helvetica-Bold", 9)
    c.drawString(left_margin, y, f"File: {os.path.basename(file_path)}")
    c.setLineWidth(0.4)
    c.line(left_margin, y - 3, 565, y - 3)
    return y - 12


def generate_practical_codes_pdf(practicals_dir: str, output_dir: str) -> str:
    os.makedirs(output_dir, exist_ok=True)
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    pdf_name = f"practical_codes_{timestamp}.pdf"
    output_path = os.path.join(output_dir, pdf_name)

    c = canvas.Canvas(output_path, pagesize=A4)
    _, page_height = A4
    left_margin = 28
    top_margin = page_height - 40
    bottom_margin = 24
    line_height = 7.4
    code_font_size = 6.7

    practical_groups = collect_practical_py_files(practicals_dir)
    if not practical_groups:
        raise RuntimeError("No practical Python files were found.")

    for practical_idx, (practical_name, file_paths) in enumerate(practical_groups):
        if practical_idx > 0:
            c.showPage()

        file_names_for_header = [os.path.basename(path) for path in file_paths]
        y = draw_practical_header(c, practical_name, top_margin, left_margin, file_names_for_header)

        for file_idx, file_path in enumerate(file_paths):
            needed_space = 16
            if y < bottom_margin + needed_space:
                c.showPage()
                y = draw_practical_header(c, practical_name, top_margin, left_margin, file_names_for_header)

            y = draw_file_header(c, file_path, y, left_margin)
            c.setFont("Courier", code_font_size)
            with open(file_path, "r", encoding="utf-8") as f:
                lines = f.readlines()

            for line_no, line in enumerate(lines, 1):
                if y < bottom_margin:
                    c.showPage()
                    y = draw_practical_header(c, practical_name, top_margin, left_margin, file_names_for_header)
                    y = draw_file_header(c, f"{os.path.basename(file_path)} (continued)", y, left_margin)
                    c.setFont("Courier", code_font_size)

                safe_line = line.rstrip("\n").replace("\t", "    ")
                c.drawString(left_margin, y, f"{line_no:04d}: {safe_line[:170]}")
                y -= line_height

            if file_idx != len(file_paths) - 1:
                y -= 4

    c.save()
    return output_path
