import random
from collections import defaultdict
from typing import Dict, List

import nltk
import numpy as np
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer


def bow_tfidf_analysis(documents: List[str]) -> Dict:
    count_vectorizer = CountVectorizer()
    tfidf_vectorizer = TfidfVectorizer()

    bow_matrix = count_vectorizer.fit_transform(documents)
    tfidf_matrix = tfidf_vectorizer.fit_transform(documents)

    return {
        "vocabulary_bow": count_vectorizer.get_feature_names_out().tolist(),
        "vocabulary_tfidf": tfidf_vectorizer.get_feature_names_out().tolist(),
        "bow_matrix": bow_matrix.toarray().tolist(),
        "tfidf_matrix": np.round(tfidf_matrix.toarray(), 4).tolist(),
    }


def ngram_modeling(text: str) -> Dict:
    nltk.download("punkt", quiet=True)
    tokens = nltk.word_tokenize(text.lower())

    unigram = list(nltk.ngrams(tokens, 1))
    bigram = list(nltk.ngrams(tokens, 2))
    trigram = list(nltk.ngrams(tokens, 3))

    transition_probs = defaultdict(list)
    for gram in trigram:
        prefix = (gram[0], gram[1])
        transition_probs[prefix].append(gram[2])

    generated = []
    if len(tokens) >= 3:
        current = (tokens[0], tokens[1])
        generated.extend(list(current))
        for _ in range(12):
            choices = transition_probs.get(current)
            if not choices:
                break
            next_word = random.choice(choices)
            generated.append(next_word)
            current = (current[1], next_word)

    return {
        "unigrams": [" ".join(g) for g in unigram[:40]],
        "bigrams": [" ".join(g) for g in bigram[:40]],
        "trigrams": [" ".join(g) for g in trigram[:40]],
        "generated_text": " ".join(generated) if generated else "Not enough data for generation.",
    }
