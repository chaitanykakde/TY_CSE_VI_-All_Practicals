import os
from typing import Dict, List

import numpy as np
from gensim.models import Word2Vec


BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
MODELS_DIR = os.path.join(BASE_DIR, "models")


def _load_glove_vectors(limit: int = 20000):
    glove_path = os.path.join(MODELS_DIR, "glove_sample.txt")
    vectors = {}
    with open(glove_path, "r", encoding="utf-8") as f:
        for idx, line in enumerate(f):
            if idx > limit:
                break
            parts = line.strip().split()
            word = parts[0]
            vector = np.asarray(parts[1:], dtype=np.float32)
            vectors[word] = vector
    return vectors


def run_embedding_pipeline(text: str, query_word: str) -> Dict:
    tokens = [sentence.split() for sentence in text.lower().split(".") if sentence.strip()]
    if not tokens:
        tokens = [["nlp", "is", "powerful"], ["machine", "learning", "is", "useful"]]

    w2v_model = Word2Vec(sentences=tokens, vector_size=50, window=5, min_count=1, workers=1, epochs=100)
    nearest_w2v = w2v_model.wv.most_similar(query_word.lower(), topn=5) if query_word.lower() in w2v_model.wv else []

    glove_vectors = _load_glove_vectors()
    nearest_glove = []
    query = query_word.lower()
    if query in glove_vectors:
        q_vec = glove_vectors[query]
        similarities = []
        for word, vec in glove_vectors.items():
            if word == query:
                continue
            sim = np.dot(q_vec, vec) / (np.linalg.norm(q_vec) * np.linalg.norm(vec) + 1e-8)
            similarities.append((word, float(sim)))
        similarities.sort(key=lambda x: x[1], reverse=True)
        nearest_glove = similarities[:5]

    return {
        "word2vec_vocabulary_size": len(w2v_model.wv),
        "word2vec_similar_words": [{"word": word, "score": round(score, 4)} for word, score in nearest_w2v],
        "glove_similar_words": [{"word": word, "score": round(score, 4)} for word, score in nearest_glove],
    }
