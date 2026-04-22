import re
import string
from typing import Dict, List

import nltk
import spacy
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import word_tokenize


CONTRACTIONS = {
    "can't": "cannot",
    "won't": "will not",
    "n't": " not",
    "'re": " are",
    "'s": " is",
    "'d": " would",
    "'ll": " will",
    "'t": " not",
    "'ve": " have",
    "'m": " am",
}


def ensure_nltk_resources() -> None:
    resources = [
        "punkt",
        "punkt_tab",
        "stopwords",
        "wordnet",
        "omw-1.4",
    ]
    for resource in resources:
        nltk.download(resource, quiet=True)


def ensure_spacy_model():
    try:
        return spacy.load("en_core_web_sm")
    except OSError:
        from spacy.cli import download

        download("en_core_web_sm")
        return spacy.load("en_core_web_sm")


def expand_contractions(text: str) -> str:
    updated = text
    for contraction, replacement in CONTRACTIONS.items():
        updated = re.sub(contraction, replacement, updated, flags=re.IGNORECASE)
    return updated


def extract_entities(text: str) -> Dict[str, List[str]]:
    email_pattern = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"
    phone_pattern = r"(?:\+91[-\s]?)?[6-9]\d{9}"
    url_pattern = r"https?://[^\s]+|www\.[^\s]+"
    return {
        "emails": re.findall(email_pattern, text),
        "phone_numbers": re.findall(phone_pattern, text),
        "urls": re.findall(url_pattern, text),
    }


def preprocess_text(text: str) -> Dict:
    ensure_nltk_resources()
    entities = extract_entities(text)
    expanded = expand_contractions(text)
    lower = expanded.lower()
    without_punctuation = lower.translate(str.maketrans("", "", string.punctuation))
    tokens = word_tokenize(without_punctuation)
    stop_words = set(stopwords.words("english"))
    filtered_tokens = [token for token in tokens if token not in stop_words and token.isalpha()]

    return {
        "original_text": text,
        "expanded_text": expanded,
        "cleaned_text": " ".join(filtered_tokens),
        "tokens": filtered_tokens,
        "extracted_entities": entities,
    }


def tokenize_stem_lemmatize(text: str) -> Dict:
    ensure_nltk_resources()
    nlp = ensure_spacy_model()
    stemmer = PorterStemmer()
    lemmatizer = WordNetLemmatizer()

    nltk_tokens = word_tokenize(text)
    spacy_tokens = [token.text for token in nlp(text)]

    stemmed_tokens = [stemmer.stem(token) for token in nltk_tokens]
    lemmatized_tokens = [lemmatizer.lemmatize(token.lower()) for token in nltk_tokens]

    return {
        "nltk_tokens": nltk_tokens,
        "spacy_tokens": spacy_tokens,
        "porter_stems": stemmed_tokens,
        "wordnet_lemmas": lemmatized_tokens,
    }
