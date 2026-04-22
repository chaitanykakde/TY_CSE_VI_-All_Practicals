import os

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

from routes.api import api_bp


BASE_DIR = os.path.abspath(os.path.dirname(__file__))
FRONTEND_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "frontend"))


def create_app() -> Flask:
    app = Flask(__name__, static_folder=FRONTEND_DIR, static_url_path="")
    CORS(app)
    app.register_blueprint(api_bp)

    @app.get("/")
    def index():
        return send_from_directory(FRONTEND_DIR, "index.html")

    @app.get("/pages/<path:file_name>")
    def pages(file_name: str):
        return send_from_directory(os.path.join(FRONTEND_DIR, "pages"), file_name)

    @app.get("/<path:file_name>")
    def static_files(file_name: str):
        return send_from_directory(FRONTEND_DIR, file_name)

    @app.errorhandler(Exception)
    def handle_exception(exc: Exception):
        if request.path.startswith("/api/"):
            return jsonify({"ok": False, "error": str(exc)}), 500
        raise exc

    return app


if __name__ == "__main__":
    flask_app = create_app()
    flask_app.run(host="127.0.0.1", port=5021, debug=False)
