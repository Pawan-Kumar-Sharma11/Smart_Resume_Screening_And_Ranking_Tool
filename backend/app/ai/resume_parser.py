import pdfplumber
from docx import Document
import re

# -------------------------------
# Extract Text
# -------------------------------

def extract_text(file_path):

    if file_path.endswith(".pdf"):

        text = ""

        with pdfplumber.open(file_path) as pdf:

            for page in pdf.pages:
                text += page.extract_text() + "\n"

        return text

    elif file_path.endswith(".docx"):

        doc = Document(file_path)

        return "\n".join([p.text for p in doc.paragraphs])

    return ""


# -------------------------------
# Name
# -------------------------------

def extract_name(text):

    lines = text.split("\n")

    for line in lines:

        if len(line.split()) <= 4 and len(line) > 2:

            return line.strip()

    return "Not Found"


# -------------------------------
# Email
# -------------------------------

def extract_email(text):

    pattern = r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"

    match = re.search(pattern, text)

    if match:
        return match.group()

    return "Not Found"


# -------------------------------
# Phone
# -------------------------------

SKILLS = [

    "python",
    "java",
    "sql",
    "html",
    "css",
    "javascript",
    "bootstrap",
    "react",
    "django",
    "fastapi",
    "machine learning",
    "deep learning",
    "power bi",
    "excel",
    "pandas",
    "numpy",
    "scikit-learn",
    "tensorflow",
    "git",
    "github"
]


def extract_skills(text):

    text = text.lower()

    found = []

    for skill in SKILLS:

        if skill in text:

            found.append(skill.title())

    return list(set(found))

def extract_phone(text):

    pattern = r"(\+91[- ]?)?[6-9]\d{9}"

    match = re.search(pattern, text)

    if match:
        return match.group()

    return "Not Found"

def extract_education(text):

    education = []

    keywords = [

        "b.tech",
        "btech",
        "m.tech",
        "diploma",
        "bca",
        "mca",
        "b.sc",
        "m.sc",
        "computer science",
        "engineering"
    ]

    for line in text.split("\n"):

        for key in keywords:

            if key in line.lower():

                education.append(line)

    return education

def extract_experience(text):

    pattern = r"(\d+)\+?\s*(years|year)"

    matches = re.findall(pattern, text.lower())

    if matches:

        return matches

    return []

def parse_resume(file_path):

    text = extract_text(file_path)

    return {

        "name": extract_name(text),

        "email": extract_email(text),

        "phone": extract_phone(text),

        "skills": extract_skills(text),

        "education": extract_education(text),

        "experience": extract_experience(text),

        "text": text

    }