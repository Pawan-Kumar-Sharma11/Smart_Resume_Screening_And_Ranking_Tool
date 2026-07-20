import json
from pathlib import Path

# Project root
PROJECT_DIR = Path(__file__).resolve().parents[3]

# JSON file created in Step 8
PARSED_FILE = PROJECT_DIR / "backend" / "data" / "parsed_resumes.json"


def load_parsed_resumes():
    """
    Load all parsed resumes from JSON.
    """

    if not PARSED_FILE.exists():
        return []

    with open(PARSED_FILE, "r", encoding="utf-8") as f:
        return json.load(f)