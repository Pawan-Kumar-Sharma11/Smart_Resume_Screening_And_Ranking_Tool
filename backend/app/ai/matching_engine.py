from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import re

# Load model only once
model = SentenceTransformer("all-MiniLM-L6-v2")


# ------------------------------------
# Semantic Similarity Score
# ------------------------------------
def semantic_score(resume_text, job_description):

    resume_embedding = model.encode([resume_text])

    job_embedding = model.encode([job_description])

    similarity = float(
        cosine_similarity(
            resume_embedding,
            job_embedding
        )[0][0]
    )

    return float(round(similarity * 100, 2))


# ------------------------------------
# Keyword Matching Score
# ------------------------------------
def keyword_score(resume_text, job_description):

    resume_words = set(
        re.findall(r"\w+", resume_text.lower())
    )

    job_words = set(
        re.findall(r"\w+", job_description.lower())
    )

    common = resume_words.intersection(job_words)

    if len(job_words) == 0:
        return 0.0

    score = (len(common) / len(job_words)) * 100

    return float(round(score, 2))


# ------------------------------------
# Skill Matching Score
# ------------------------------------
def skill_score(candidate_skills, job_description):

    jd = job_description.lower()

    matched = 0

    for skill in candidate_skills:
        if skill.lower() in jd:
            matched += 1

    if len(candidate_skills) == 0:
        return 0.0

    score = (matched / len(candidate_skills)) * 100

    return float(round(score, 2))


# ------------------------------------
# Experience Score
# ------------------------------------
def experience_score(experience, job_description):

    jd = job_description.lower()

    match = re.search(r"(\d+)\+?\s*year", jd)

    if not match:
        return 100.0

    required = int(match.group(1))

    if experience:
        try:
            candidate = int(experience[0][0])
        except (ValueError, IndexError, TypeError):
            candidate = 0
    else:
        candidate = 0

    if candidate >= required:
        return 100.0

    score = (candidate / required) * 100

    return float(round(score, 2))


# ------------------------------------
# Final ATS Score
# ------------------------------------
def ats_score(candidate, job_description):

    semantic = semantic_score(
        candidate.get("text", ""),
        job_description
    )

    keyword = keyword_score(
        candidate.get("text", ""),
        job_description
    )

    skill = skill_score(
        candidate.get("skills", []),
        job_description
    )

    experience = experience_score(
        candidate.get("experience", []),
        job_description
    )

    final = float(
        semantic * 0.40 +
        keyword * 0.30 +
        skill * 0.20 +
        experience * 0.10
    )

    return {
        "semantic": float(semantic),
        "keyword": float(keyword),
        "skill": float(skill),
        "experience": float(experience),
        "final": float(round(final, 2))
    }


# ------------------------------------
# Recommendation
# ------------------------------------
def recommendation(score):

    if score >= 90:
        return "⭐⭐⭐⭐⭐ Highly Recommended"

    elif score >= 80:
        return "⭐⭐⭐⭐ Recommended"

    elif score >= 70:
        return "⭐⭐⭐ Shortlisted"

    elif score >= 60:
        return "⭐⭐ Average"

    return "❌ Not Recommended"