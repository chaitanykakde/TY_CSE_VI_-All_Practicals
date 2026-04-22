const practicalGrid = document.getElementById("practical-grid");
const inputGallery = document.getElementById("input-gallery");
const outputGallery = document.getElementById("output-gallery");
const statusText = document.getElementById("status-text");
const runMetrics = document.getElementById("run-metrics");
const loadingIndicator = document.getElementById("loading-indicator");
const liveControls = document.getElementById("live-controls");
const startLiveBtn = document.getElementById("start-live-btn");
const stopLiveBtn = document.getElementById("stop-live-btn");
const printPdfBtn = document.getElementById("print-pdf-btn");

let isRunning = false;
let selectedPractical = null;

async function parseApiJson(response) {
    const bodyText = await response.text();
    try {
        return JSON.parse(bodyText);
    } catch (_error) {
        const compact = bodyText.replace(/\s+/g, " ").slice(0, 120);
        throw new Error(`Server returned non-JSON response: ${compact}`);
    }
}

function imageCard(src, label) {
    const wrapper = document.createElement("div");
    wrapper.className = "image-card";

    const img = document.createElement("img");
    img.src = src;
    img.alt = label;
    img.loading = "lazy";

    const text = document.createElement("span");
    text.textContent = label;

    wrapper.append(img, text);
    return wrapper;
}

function renderGallery(target, images, title) {
    const titleNode = document.createElement("h3");
    titleNode.className = "gallery-section-title";
    titleNode.textContent = title;
    target.innerHTML = "";
    target.appendChild(titleNode);
    if (!images || images.length === 0) {
        const note = document.createElement("p");
        note.className = "gallery-empty-note";
        note.textContent = "No static input required for this practical.";
        target.appendChild(note);
        return;
    }
    images.forEach((src) => {
        const name = src.split("/").pop();
        target.appendChild(imageCard(src, name));
    });
}

function setRunningState(running) {
    isRunning = running;
    if (running) {
        loadingIndicator.classList.remove("hidden");
        practicalGrid.querySelectorAll(".card").forEach((node) => node.classList.add("running"));
    } else {
        loadingIndicator.classList.add("hidden");
        practicalGrid.querySelectorAll(".card").forEach((node) => node.classList.remove("running"));
    }
}

function setLiveControlVisibility(practical) {
    if (practical && practical.mode === "webcam") {
        liveControls.classList.remove("hidden");
    } else {
        liveControls.classList.add("hidden");
    }
}

function splitOutputGroups(images) {
    const groups = {};
    images.forEach((src) => {
        const fileName = src.split("/").pop() || "";
        const base = fileName.replace(".png", "");
        const splitIndex = base.indexOf("_");
        const key = splitIndex === -1 ? "results" : base.slice(0, splitIndex);
        if (!groups[key]) {
            groups[key] = [];
        }
        groups[key].push(src);
    });
    return groups;
}

function renderGroupedOutput(images) {
    outputGallery.innerHTML = "";
    const groups = splitOutputGroups(images);
    Object.entries(groups).forEach(([key, groupImages]) => {
        const sectionTitle = document.createElement("h3");
        sectionTitle.className = "gallery-section-title";
        sectionTitle.textContent = `Output set: ${key}`;
        outputGallery.appendChild(sectionTitle);
        groupImages.forEach((src) => {
            const name = src.split("/").pop();
            outputGallery.appendChild(imageCard(src, name));
        });
    });
}

async function runPractical(practical) {
    if (isRunning) {
        return;
    }
    selectedPractical = practical;
    setLiveControlVisibility(practical);
    setRunningState(true);
    statusText.textContent = `Running Practical ${practical.id}: ${practical.title}...`;
    runMetrics.textContent = "";
    renderGallery(inputGallery, practical.input_images, "Input Images");
    outputGallery.innerHTML = "";
    try {
        const response = await fetch(`/api/run/${practical.id}`, { method: "POST" });
        const payload = await parseApiJson(response);
        if (!payload.ok) {
            statusText.textContent = `Error: ${payload.error}`;
            return;
        }

        if (practical.mode === "webcam") {
            const msg = payload.message || "Webcam practical launched.";
            statusText.textContent = `${msg} Use "Close Live Feed" button, Q, or ESC to stop.`;
            runMetrics.textContent = "Live mode: webcam stream running in OpenCV window(s).";
            outputGallery.innerHTML = "";
        } else {
            statusText.textContent = "Practical executed successfully. Output images updated.";
            runMetrics.textContent = `Execution time: ${payload.execution_ms} ms | Output images: ${payload.output_count}`;
            renderGroupedOutput(payload.output_images);
        }
    } catch (error) {
        statusText.textContent = `Execution failed: ${error}`;
    } finally {
        setRunningState(false);
    }
}

async function stopLiveFeed() {
    if (!selectedPractical || selectedPractical.mode !== "webcam") {
        return;
    }
    if (isRunning) {
        return;
    }
    setRunningState(true);
    statusText.textContent = `Closing live feed for Practical ${selectedPractical.id}...`;
    try {
        const response = await fetch(`/api/stop/${selectedPractical.id}`, { method: "POST" });
        const payload = await parseApiJson(response);
        if (!payload.ok) {
            statusText.textContent = `Error: ${payload.error}`;
            return;
        }
        statusText.textContent = payload.message;
        runMetrics.textContent = `Live status: ${payload.live_status}`;
    } catch (error) {
        statusText.textContent = `Unable to stop live feed: ${error}`;
    } finally {
        setRunningState(false);
    }
}

async function printCodesPdf() {
    if (isRunning) {
        return;
    }
    setRunningState(true);
    statusText.textContent = "Generating practical code PDF...";
    runMetrics.textContent = "Formatting all practical Python files into compact printable pages.";
    try {
        const response = await fetch("/api/export/practical-codes-pdf", { method: "POST" });
        const payload = await parseApiJson(response);
        if (!payload.ok) {
            statusText.textContent = `PDF generation failed: ${payload.error}`;
            return;
        }
        statusText.textContent = payload.message;
        runMetrics.textContent = "Download started. Attach this PDF in your practical manual.";
        window.open(payload.download_url, "_blank");
    } catch (error) {
        statusText.textContent = `Unable to generate PDF: ${error.message || error}`;
        runMetrics.textContent = "Tip: open dashboard from http://127.0.0.1:5199 and refresh once.";
    } finally {
        setRunningState(false);
    }
}

function card(practical) {
    const node = document.createElement("article");
    node.className = "card";
    node.innerHTML = `
        <h3>${practical.id}. ${practical.title}</h3>
        <p>${practical.description}</p>
    `;
    node.addEventListener("click", () => runPractical(practical));
    return node;
}

async function init() {
    const response = await fetch("/api/practicals");
    const practicals = await parseApiJson(response);
    practicals.forEach((item) => practicalGrid.appendChild(card(item)));
}

startLiveBtn.addEventListener("click", () => {
    if (selectedPractical && selectedPractical.mode === "webcam") {
        runPractical(selectedPractical);
    }
});
stopLiveBtn.addEventListener("click", stopLiveFeed);
printPdfBtn.addEventListener("click", printCodesPdf);

init();
