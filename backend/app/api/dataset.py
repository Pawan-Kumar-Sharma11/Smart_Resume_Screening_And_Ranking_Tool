from fastapi import APIRouter
from app.services.dataset_service import load_parsed_resumes
from pathlib import Path
import json
import os
from app.ai.dataset_loader import load_dataset
from app.ai.resume_parser import parse_resume
router = APIRouter(tags=["Dataset"])


# Change this path if your dataset is stored somewhere else


PROJECT_DIR = Path(__file__).resolve().parents[3]
DATASET_PATH = PROJECT_DIR / "dataset" / "data" / "data"

print("Dataset Path:", DATASET_PATH)


@router.get("/dataset")
def dataset_info():

    resumes = load_dataset(DATASET_PATH)

    categories = set()

    for resume in resumes:
        categories.add(resume["category"])

    return {
    "total_resumes": len(resumes),
    "categories": len(categories),
    "sample": resumes[:10]
}

@router.get("/parse-first-resume")
def parse_first_resume():

    resumes = load_dataset(DATASET_PATH)

    if not resumes:
        return {
            "message": "No resumes found."
        }

    first_resume = resumes[0]

    candidate = parse_resume(first_resume["path"])

    return {
        "category": first_resume["category"],
        "candidate": candidate
    }

@router.get("/parse-first-10")
def parse_first_10():

    resumes = load_dataset(DATASET_PATH)

    parsed_resumes = []

    for resume in resumes[:10]:

        try:

            candidate = parse_resume(resume["path"])

            candidate["category"] = resume["category"]

            candidate["filename"] = os.path.basename(resume["path"])

            parsed_resumes.append(candidate)

        except Exception as e:

            parsed_resumes.append({

                "filename": os.path.basename(resume["path"]),

                "error": str(e)

            })

    return {

        "total_parsed": len(parsed_resumes),

        "results": parsed_resumes

    }

@router.get("/parse-all-resumes")
def parse_all_resumes():

    resumes = load_dataset(DATASET_PATH)

    parsed_resumes = []

    for index, resume in enumerate(resumes):

        try:

            candidate = parse_resume(resume["path"])

            candidate["category"] = resume["category"]

            candidate["filename"] = os.path.basename(resume["path"])

            parsed_resumes.append(candidate)

            print(f"Parsed {index + 1}/{len(resumes)}")

        except Exception as e:

            print("=" * 60)
            print("ERROR PARSING:")
            print(resume["path"])
            print("Exception:", repr(e))
            print("=" * 60)

    output_file = PROJECT_DIR / "backend" / "data" / "parsed_resumes.json"

    print("Saving to:", output_file)
    print("Total parsed:", len(parsed_resumes))

    with open(output_file, "w", encoding="utf-8") as f:
        print("First parsed resume:", parsed_resumes[0] if parsed_resumes else "No resumes")
        json.dump(parsed_resumes, f, indent=4, ensure_ascii=False)

    print("File saved successfully.")

    return {
        "message": "Parsing Completed",
        "total_parsed": len(parsed_resumes),
        "saved_to": str(output_file)
    }

@router.get("/parsed-resumes")
def parsed_resumes():

    resumes = load_parsed_resumes()

    return {
        "total": len(resumes),
        "sample": resumes[:5]
    }