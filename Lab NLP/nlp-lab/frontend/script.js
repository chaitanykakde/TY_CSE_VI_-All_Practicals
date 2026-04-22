const API_BASE = "http://127.0.0.1:5021/api";

const practicalConfig = {
    p1: {
        endpoint: "/preprocessing",
        buildPayload: () => ({ text: document.getElementById("mainText").value }),
    },
    p2: {
        endpoint: "/tokenization",
        buildPayload: () => ({ text: document.getElementById("mainText").value }),
    },
    p3: {
        endpoint: "/tfidf",
        buildPayload: () => ({ documents: document.getElementById("mainText").value }),
    },
    p4: {
        endpoint: "/ngram",
        buildPayload: () => ({ text: document.getElementById("mainText").value }),
    },
    p5: {
        endpoint: "/spam",
        buildPayload: () => ({ text: document.getElementById("mainText").value }),
    },
    p6: {
        endpoint: "/embeddings",
        buildPayload: () => ({
            text: document.getElementById("mainText").value,
            query_word: document.getElementById("queryWord").value,
        }),
    },
    p7: {
        endpoint: "/sentiment",
        buildPayload: () => ({ text: document.getElementById("mainText").value }),
    },
    p8: {
        endpoint: "/lda",
        buildPayload: () => ({
            text: document.getElementById("mainText").value,
            num_topics: Number(document.getElementById("numTopics").value || 3),
        }),
    },
    p9: {
        endpoint: "/bert",
        buildPayload: () => ({
            context: document.getElementById("mainText").value,
            question: document.getElementById("questionText").value,
        }),
    },
    p10: {
        endpoint: "/summarization",
        buildPayload: () => ({ text: document.getElementById("mainText").value }),
    },
};

function renderMatrix(title, matrix) {
    if (!Array.isArray(matrix)) return "";
    const formatCell = (cell) => {
        if (cell && typeof cell === "object") {
            return `<pre>${JSON.stringify(cell, null, 2)}</pre>`;
        }
        return `${cell}`;
    };
    const rows = matrix
        .map((row) => `<tr>${row.map((cell) => `<td>${formatCell(cell)}</td>`).join("")}</tr>`)
        .join("");
    return `<h4>${title}</h4><table>${rows}</table>`;
}

function renderObject(key, value) {
    if (typeof value === "string" && value.length > 100 && value.includes("iVBOR")) {
        return `<h4>${key}</h4><img class="plot-img" src="data:image/png;base64,${value}" alt="${key}" />`;
    }
    if (typeof value === "string" && value.length > 50 && !value.endsWith("==")) {
        return `<h4>${key}</h4><pre>${value}</pre>`;
    }
    if (Array.isArray(value) && value.length > 0 && Array.isArray(value[0])) {
        return renderMatrix(key, value);
    }
    if (Array.isArray(value) || typeof value === "object") {
        return `<h4>${key}</h4><pre>${JSON.stringify(value, null, 2)}</pre>`;
    }
    return `<p><strong>${key}:</strong> ${value}</p>`;
}

function renderOutput(payload) {
    const output = document.getElementById("outputContent");
    output.innerHTML = "";
    Object.entries(payload).forEach(([key, value]) => {
        output.innerHTML += renderObject(key, value);
    });
}

async function runPractical() {
    const root = document.body.dataset.practical;
    const cfg = practicalConfig[root];
    const status = document.getElementById("status");
    const runBtn = document.getElementById("runBtn");

    runBtn.disabled = true;
    status.textContent = "Running NLP pipeline...";
    try {
        const response = await fetch(`${API_BASE}${cfg.endpoint}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cfg.buildPayload()),
        });
        const rawText = await response.text();
        let data;
        try {
            data = JSON.parse(rawText);
        } catch (_error) {
            throw new Error(`Server returned non-JSON response: ${rawText.slice(0, 120)}`);
        }
        if (data.ok === false && data.error) {
            throw new Error(data.error);
        }
        renderOutput(data);
        status.textContent = "Execution completed successfully.";
    } catch (error) {
        status.textContent = `Error: ${error.message}`;
    } finally {
        runBtn.disabled = false;
    }
}

if (document.getElementById("runBtn")) {
    document.getElementById("runBtn").addEventListener("click", runPractical);
}
