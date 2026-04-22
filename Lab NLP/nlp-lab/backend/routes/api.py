from flask import Blueprint, jsonify, request

from services.bert_qa import answer_question
from services.classification import run_sentiment_analysis, run_spam_classification
from services.embeddings import run_embedding_pipeline
from services.preprocessing import preprocess_text, tokenize_stem_lemmatize
from services.summarization import summarize_text
from services.topic_model import run_lda_topic_modeling
from services.vectorization import bow_tfidf_analysis, ngram_modeling


api_bp = Blueprint("api", __name__, url_prefix="/api")


@api_bp.post("/preprocessing")
def preprocessing_route():
    text = request.json.get("text", "")
    return jsonify(preprocess_text(text))


@api_bp.post("/tokenization")
def tokenization_route():
    text = request.json.get("text", "")
    return jsonify(tokenize_stem_lemmatize(text))


@api_bp.post("/tfidf")
def tfidf_route():
    documents = request.json.get("documents", [])
    if isinstance(documents, str):
        documents = [line.strip() for line in documents.split("\n") if line.strip()]
    return jsonify(bow_tfidf_analysis(documents))


@api_bp.post("/ngram")
def ngram_route():
    text = request.json.get("text", "")
    return jsonify(ngram_modeling(text))


@api_bp.post("/spam")
def spam_route():
    text = request.json.get("text", "")
    return jsonify(run_spam_classification(text))


@api_bp.post("/embeddings")
def embeddings_route():
    text = request.json.get("text", "")
    query_word = request.json.get("query_word", "language")
    return jsonify(run_embedding_pipeline(text, query_word))


@api_bp.post("/sentiment")
def sentiment_route():
    text = request.json.get("text", "")
    return jsonify(run_sentiment_analysis(text))


@api_bp.post("/lda")
def lda_route():
    text = request.json.get("text", "")
    num_topics = int(request.json.get("num_topics", 3))
    return jsonify(run_lda_topic_modeling(text, num_topics))


@api_bp.post("/bert")
def bert_route():
    context = request.json.get("context", "")
    question = request.json.get("question", "")
    return jsonify(answer_question(context, question))


@api_bp.post("/summarization")
def summarization_route():
    text = request.json.get("text", "")
    return jsonify(summarize_text(text))
