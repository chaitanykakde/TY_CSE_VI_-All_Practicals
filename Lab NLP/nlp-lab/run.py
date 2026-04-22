import os
import subprocess
import sys


ROOT_DIR = os.path.abspath(os.path.dirname(__file__))
BACKEND_DIR = os.path.join(ROOT_DIR, "backend")


def main():
    print("Starting NLP Lab backend server at http://127.0.0.1:5021")
    print("Open frontend dashboard at:")
    print(f"file:///{os.path.join(ROOT_DIR, 'frontend', 'index.html').replace(os.sep, '/')}")
    subprocess.run([sys.executable, os.path.join(BACKEND_DIR, "app.py")], check=True)


if __name__ == "__main__":
    main()
