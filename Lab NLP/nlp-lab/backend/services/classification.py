import base64
import io
import os
from typing import Dict

import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.svm import LinearSVC


BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
MODELS_DIR = os.path.join(BASE_DIR, "models")


def _confusion_matrix_base64(cm: np.ndarray, labels) -> str:
    fig, ax = plt.subplots(figsize=(4, 3))
    im = ax.imshow(cm, cmap="Blues")
    ax.figure.colorbar(im, ax=ax)
    ax.set_xticks(range(len(labels)))
    ax.set_yticks(range(len(labels)))
    ax.set_xticklabels(labels)
    ax.set_yticklabels(labels)
    ax.set_xlabel("Predicted")
    ax.set_ylabel("Actual")
    for i in range(cm.shape[0]):
        for j in range(cm.shape[1]):
            ax.text(j, i, cm[i, j], ha="center", va="center", color="black")
    fig.tight_layout()
    buffer = io.BytesIO()
    fig.savefig(buffer, format="png")
    plt.close(fig)
    return base64.b64encode(buffer.getvalue()).decode("utf-8")


def run_spam_classification(user_text: str) -> Dict:
    dataset_path = os.path.join(MODELS_DIR, "spam_sample.csv")
    df = pd.read_csv(dataset_path)

    X_train, X_test, y_train, y_test = train_test_split(
        df["text"], df["label"], test_size=0.3, random_state=42, stratify=df["label"]
    )

    nb_model = Pipeline(
        [
            ("tfidf", TfidfVectorizer()),
            ("clf", MultinomialNB()),
        ]
    )
    svm_model = Pipeline(
        [
            ("tfidf", TfidfVectorizer()),
            ("clf", LinearSVC()),
        ]
    )

    nb_model.fit(X_train, y_train)
    svm_model.fit(X_train, y_train)

    nb_preds = nb_model.predict(X_test)
    svm_preds = svm_model.predict(X_test)

    nb_cm = confusion_matrix(y_test, nb_preds, labels=["ham", "spam"])
    svm_cm = confusion_matrix(y_test, svm_preds, labels=["ham", "spam"])

    return {
        "naive_bayes_accuracy": round(accuracy_score(y_test, nb_preds), 4),
        "svm_accuracy": round(accuracy_score(y_test, svm_preds), 4),
        "naive_bayes_prediction": nb_model.predict([user_text])[0],
        "svm_prediction": svm_model.predict([user_text])[0],
        "naive_bayes_confusion_matrix": nb_cm.tolist(),
        "svm_confusion_matrix": svm_cm.tolist(),
        "naive_bayes_cm_plot": _confusion_matrix_base64(nb_cm, ["ham", "spam"]),
        "svm_cm_plot": _confusion_matrix_base64(svm_cm, ["ham", "spam"]),
    }


def run_sentiment_analysis(user_text: str) -> Dict:
    dataset_path = os.path.join(MODELS_DIR, "sentiment_sample.csv")
    df = pd.read_csv(dataset_path)

    X_train, X_test, y_train, y_test = train_test_split(
        df["text"], df["label"], test_size=0.3, random_state=42, stratify=df["label"]
    )

    vectorizer = TfidfVectorizer()
    X_train_vec = vectorizer.fit_transform(X_train)
    X_test_vec = vectorizer.transform(X_test)

    nb_model = MultinomialNB()
    lr_model = LogisticRegression(max_iter=1000)

    nb_model.fit(X_train_vec, y_train)
    lr_model.fit(X_train_vec, y_train)

    nb_preds = nb_model.predict(X_test_vec)
    lr_preds = lr_model.predict(X_test_vec)

    user_vec = vectorizer.transform([user_text])
    nb_prob = nb_model.predict_proba(user_vec)[0]
    lr_prob = lr_model.predict_proba(user_vec)[0]
    labels = nb_model.classes_.tolist()

    return {
        "naive_bayes_accuracy": round(accuracy_score(y_test, nb_preds), 4),
        "logistic_regression_accuracy": round(accuracy_score(y_test, lr_preds), 4),
        "naive_bayes_prediction": nb_model.predict(user_vec)[0],
        "logistic_regression_prediction": lr_model.predict(user_vec)[0],
        "naive_bayes_probability": {labels[i]: round(float(nb_prob[i]), 4) for i in range(len(labels))},
        "logistic_regression_probability": {labels[i]: round(float(lr_prob[i]), 4) for i in range(len(labels))},
        "naive_bayes_confusion_matrix": confusion_matrix(y_test, nb_preds, labels=labels).tolist(),
        "logistic_confusion_matrix": confusion_matrix(y_test, lr_preds, labels=labels).tolist(),
    }
