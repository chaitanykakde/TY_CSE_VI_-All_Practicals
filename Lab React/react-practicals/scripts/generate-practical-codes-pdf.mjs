import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";

const CURRENT_FILE = fileURLToPath(import.meta.url);
const ROOT_DIR = path.resolve(path.dirname(CURRENT_FILE), "..");
const PAGES_DIR = path.join(ROOT_DIR, "src", "pages");
const OUTPUT_DIR = path.join(ROOT_DIR, "exports");

const CODE_FILE_EXTENSIONS = new Set([".js", ".jsx", ".ts", ".tsx", ".css"]);

function toDisplayPath(absPath) {
  return path.relative(ROOT_DIR, absPath).replaceAll("\\", "/");
}

function getPracticalNumber(folderName) {
  const match = folderName.match(/^Practical(\d+)_/i);
  return match ? Number.parseInt(match[1], 10) : Number.POSITIVE_INFINITY;
}

function collectPracticalGroups() {
  const entries = fs
    .readdirSync(PAGES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^Practical\d+_/i.test(entry.name))
    .sort((a, b) => getPracticalNumber(a.name) - getPracticalNumber(b.name));

  const groups = [];
  for (const entry of entries) {
    const practicalDir = path.join(PAGES_DIR, entry.name);
    const files = fs
      .readdirSync(practicalDir, { withFileTypes: true })
      .filter((file) => file.isFile() && CODE_FILE_EXTENSIONS.has(path.extname(file.name)))
      .map((file) => path.join(practicalDir, file.name))
      .sort((a, b) => {
        const aName = path.basename(a);
        const bName = path.basename(b);
        if (aName === "index.jsx") return -1;
        if (bName === "index.jsx") return 1;
        return aName.localeCompare(bName);
      });

    if (files.length > 0) {
      groups.push({
        practicalName: entry.name,
        practicalNumber: getPracticalNumber(entry.name),
        files,
      });
    }
  }
  return groups;
}

function drawPracticalHeader(doc, practicalName, filesIncluded, margins, topY) {
  doc.font("Helvetica-Bold").fontSize(12).text(`Practical: ${practicalName}`, margins.left, topY);
  doc
    .font("Helvetica")
    .fontSize(8)
    .text("React Practical Code Export", margins.left, topY + 13);
  doc
    .font("Helvetica-Oblique")
    .fontSize(7)
    .text(
      "Note: Each practical starts on a new page. Files in same practical continue in remaining page space.",
      margins.left,
      topY + 24
    );
  doc
    .font("Helvetica-Bold")
    .fontSize(7)
    .text(`Files included: ${filesIncluded.join(", ")}`, margins.left, topY + 33, {
      width: doc.page.width - margins.left - margins.right,
    });
  return topY + 47;
}

function drawFileHeader(doc, filePath, margins, y) {
  doc.font("Helvetica-Bold").fontSize(9).text(`File: ${toDisplayPath(filePath)}`, margins.left, y);
  doc
    .moveTo(margins.left, y + 10)
    .lineTo(doc.page.width - margins.right, y + 10)
    .lineWidth(0.5)
    .stroke();
  return y + 15;
}

function writeCodeLines(doc, content, margins, startY) {
  const bottomY = doc.page.height - margins.bottom;
  const lineHeight = 7.2;
  const maxCharsPerLine = 160;
  let y = startY;

  doc.font("Courier").fontSize(6.6);
  const lines = content.split("\n");
  for (let index = 0; index < lines.length; index += 1) {
    const raw = lines[index].replaceAll("\t", "    ");
    const printable = raw.length > maxCharsPerLine ? `${raw.slice(0, maxCharsPerLine - 3)}...` : raw;

    if (y > bottomY - lineHeight) {
      return { nextLine: index + 1, nextY: y, completed: false };
    }

    doc.text(`${String(index + 1).padStart(4, "0")}: ${printable}`, margins.left, y, {
      width: doc.page.width - margins.left - margins.right,
      lineBreak: false,
    });
    y += lineHeight;
  }
  return { nextLine: lines.length, nextY: y, completed: true };
}

function generatePdf() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14);
  const outputPath = path.join(OUTPUT_DIR, `react_practical_codes_${timestamp}.pdf`);
  const textOutputPath = path.join(OUTPUT_DIR, `react_practical_codes_${timestamp}.txt`);
  const groups = collectPracticalGroups();

  if (groups.length === 0) {
    throw new Error("No practical folders found under src/pages.");
  }

  const doc = new PDFDocument({ size: "A4", margin: 0 });
  doc.pipe(fs.createWriteStream(outputPath));
  const margins = { left: 28, right: 28, top: 40, bottom: 24 };

  groups.forEach((group, practicalIndex) => {
    if (practicalIndex > 0) doc.addPage();

    const fileNames = group.files.map((f) => path.basename(f));
    let y = drawPracticalHeader(doc, group.practicalName, fileNames, margins, margins.top);

    for (let fileIndex = 0; fileIndex < group.files.length; fileIndex += 1) {
      const filePath = group.files[fileIndex];
      const content = fs.readFileSync(filePath, "utf8");

      if (y > doc.page.height - margins.bottom - 20) {
        doc.addPage();
        y = drawPracticalHeader(doc, group.practicalName, fileNames, margins, margins.top);
      }
      y = drawFileHeader(doc, filePath, margins, y);

      let remainingContent = content;
      let firstChunk = true;
      while (remainingContent.length > 0) {
        const result = writeCodeLines(doc, remainingContent, margins, y);
        if (result.completed) {
          y = result.nextY + 4;
          break;
        }

        const lines = remainingContent.split("\n");
        const nextStart = result.nextLine - 1;
        remainingContent = lines.slice(nextStart).join("\n");
        doc.addPage();
        y = drawPracticalHeader(doc, group.practicalName, fileNames, margins, margins.top);
        y = drawFileHeader(
          doc,
          `${filePath}${firstChunk ? " (continued)" : " (continued more)"}`,
          margins,
          y
        );
        firstChunk = false;
      }
    }
  });

  doc.end();

  // Generate a plain-text companion file for easy reading in editors.
  const textParts = [];
  textParts.push("React Practical Code Export");
  textParts.push("========================================");
  textParts.push("");
  textParts.push(
    "This file is plain text and readable in any editor. It is grouped practical-by-practical."
  );
  textParts.push("");

  groups.forEach((group) => {
    textParts.push(`PRACTICAL: ${group.practicalName}`);
    textParts.push("-".repeat(80));
    group.files.forEach((filePath) => {
      textParts.push(`FILE: ${toDisplayPath(filePath)}`);
      const content = fs.readFileSync(filePath, "utf8");
      content.split("\n").forEach((line, index) => {
        textParts.push(`${String(index + 1).padStart(4, "0")}: ${line}`);
      });
      textParts.push("");
    });
    textParts.push("=".repeat(80));
    textParts.push("");
  });
  fs.writeFileSync(textOutputPath, textParts.join("\n"), "utf8");

  return { pdfPath: outputPath, txtPath: textOutputPath };
}

const output = generatePdf();
console.log(`React practical codes PDF generated: ${output.pdfPath}`);
console.log(`React practical codes TEXT generated: ${output.txtPath}`);
