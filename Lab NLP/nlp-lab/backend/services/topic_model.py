from typing import Dict, List

import gensim
import nltk
from gensim import corpora
from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize


def run_lda_topic_modeling(text: str, num_topics: int = 3) -> Dict:
    nltk.download("punkt", quiet=True)
    nltk.download("stopwords", quiet=True)

    docs = [chunk.strip() for chunk in text.split("\n") if chunk.strip()]
    if len(docs) < 3:
        docs = [
            "Natural language processing includes tokenization and lemmatization.",
            "Topic modeling discovers hidden themes in text datasets.",
            "Machine learning and deep learning improve NLP applications.",
        ] + docs

    stop_words = set(stopwords.words("english"))
    tokenized_docs: List[List[str]] = []
    for doc in docs:
        tokens = [token.lower() for token in word_tokenize(doc) if token.isalpha() and token.lower() not in stop_words]
        tokenized_docs.append(tokens)

    dictionary = corpora.Dictionary(tokenized_docs)
    corpus = [dictionary.doc2bow(doc) for doc in tokenized_docs]

    lda_model = gensim.models.LdaModel(
        corpus=corpus,
        id2word=dictionary,
        num_topics=num_topics,
        random_state=42,
        passes=20,
    )

    topics = lda_model.print_topics(num_topics=num_topics, num_words=8)
    doc_distribution = []
    for doc_bow in corpus:
        distribution = lda_model.get_document_topics(doc_bow)
        doc_distribution.append(
            [{"topic_id": int(topic_id), "weight": float(weight)} for topic_id, weight in distribution]
        )

    normalized_topics = [{"topic_id": int(topic_id), "keywords": str(keywords)} for topic_id, keywords in topics]

    return {
        "topics": normalized_topics,
        "document_topic_distribution": doc_distribution,
    }
