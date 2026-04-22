import re
from collections import Counter
from functools import lru_cache
from typing import Dict, Tuple

import nltk
from nltk.tokenize import sent_tokenize, word_tokenize
from transformers import pipeline


@lru_cache(maxsize=1)
def summarizer_pipeline() -> Tuple[object, str]:
    # Newer transformers builds may not expose "summarization" task alias.
    try:
        return pipeline("summarization", model="sshleifer/distilbart-cnn-12-6"), "summarization"
    except Exception:
        return pipeline("text-generation", model="distilgpt2"), "text_generation"


def extractive_textrank_like(text: str, max_sentences: int = 3) -> str:
    nltk.download("punkt", quiet=True)
    sentences = sent_tokenize(text)
    if len(sentences) <= max_sentences:
        return text

    words = [word.lower() for word in word_tokenize(text) if word.isalpha()]
    frequencies = Counter(words)
    sentence_scores = []
    for sentence in sentences:
        score = 0
        for word in word_tokenize(sentence.lower()):
            if word in frequencies:
                score += frequencies[word]
        sentence_scores.append((sentence, score))
    top_sentences = sorted(sentence_scores, key=lambda x: x[1], reverse=True)[:max_sentences]
    ordered = [s for s in sentences if any(s == ts[0] for ts in top_sentences)]
    return " ".join(ordered)


def summarize_text(text: str) -> Dict:
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return {"abstractive_summary": "", "extractive_summary": ""}

    extractive = extractive_textrank_like(text, max_sentences=3)
    model, mode = summarizer_pipeline()
    if mode == "summarization":
        abstractive = model(text, max_length=110, min_length=30, do_sample=False)[0]["summary_text"]
    else:
        prompt = f"Summarize this text in 2-3 concise sentences.\nText: {text}\nSummary:"
        generated = model(
            prompt,
            max_new_tokens=80,
            do_sample=False,
        )[0]["generated_text"]
        abstractive = generated.split("Summary:", 1)[-1].strip()
        if not abstractive:
            abstractive = generated.strip()

    return {
        "extractive_summary": extractive,
        "abstractive_summary": abstractive,
        "abstractive_model_mode": mode,
    }
