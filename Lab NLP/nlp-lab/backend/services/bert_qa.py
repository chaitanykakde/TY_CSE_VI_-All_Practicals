from functools import lru_cache
from typing import Dict

from transformers import pipeline


@lru_cache(maxsize=1)
def qa_pipeline():
    return pipeline("question-answering", model="distilbert-base-cased-distilled-squad")


def answer_question(context: str, question: str) -> Dict:
    model = qa_pipeline()
    result = model(question=question, context=context)
    return {
        "answer": result.get("answer", ""),
        "score": round(float(result.get("score", 0.0)), 4),
        "start": result.get("start", 0),
        "end": result.get("end", 0),
    }
