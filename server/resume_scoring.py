import re
from nlp_utils import preprocess_text

# ===============================
# SKILLS DATABASE
# ===============================
SKILLS_DB = [
    "python","java","c++","javascript","react","node","flask",
    "django","sql","mongodb","machine learning","deep learning",
    "data analysis","pandas","numpy","html","css","git","docker",
    "aws","tensorflow","pytorch","api","rest","linux","github"
]

# ===============================
# ATS ACTION VERBS
# ===============================
ACTION_VERBS = [
    "developed","implemented","designed","built","created",
    "optimized","improved","led","managed","analyzed",
    "engineered","automated","deployed","achieved","increased",
    "reduced","boosted","generated","collaborated","delivered"
]

# ===============================
# SKILLS SCORE (reduced weight)
# ===============================
def calculate_skills_score(text):
    text_lower = text.lower()
    found_skills = []

    for skill in SKILLS_DB:
        if skill in text_lower:
            found_skills.append(skill)

    score = min(len(found_skills) * 3, 25)  # reduced from 35 → 25
    return score, found_skills

# ===============================
# IMPACT SCORE (numbers toned down)
# ===============================
def calculate_impact_score(text):
    numbers = re.findall(r"\d+", text)
    score = min(len(numbers) * 1.5, 20)   # reduced weight
    return score

# ===============================
# STRUCTURE SCORE (reduced)
# ===============================
def calculate_structure_score(text):
    sections = [
        "education","skills","projects","experience",
        "certifications","internship","summary"
    ]
    text = text.lower()

    count = sum(1 for section in sections if section in text)
    score = min(count * 5, 20)  # reduced
    return score

# ===============================
# ATS SCORE (balanced)
# ===============================
def calculate_ats_score(text):
    tokens = preprocess_text(text)
    found_verbs = []

    for verb in ACTION_VERBS:
        if verb in tokens:
            found_verbs.append(verb)

    score = min(len(found_verbs) * 2, 15)  # reduced
    return score, found_verbs

# ===============================
# FINAL SCORING ENGINE
# ===============================
def score_resume(text):
    skills_score, found_skills = calculate_skills_score(text)
    impact_score = calculate_impact_score(text)
    structure_score = calculate_structure_score(text)
    ats_score, found_verbs = calculate_ats_score(text)

    raw_score = skills_score + impact_score + structure_score + ats_score

    # Stronger normalization curve
    final_score = int((raw_score / 80) * 100)

    # Clamp realistic range
    final_score = max(25, min(final_score, 95))

    strengths = []
    improvements = []

    if skills_score > 15:
        strengths.append("Strong technical skillset")
    else:
        improvements.append("Add more relevant technical skills")

    if impact_score > 10:
        strengths.append("Good use of measurable achievements")
    else:
        improvements.append("Add metrics and numbers to achievements")

    if structure_score > 12:
        strengths.append("Well structured resume")
    else:
        improvements.append("Add proper resume sections")

    if ats_score > 8:
        strengths.append("Good use of action verbs (ATS friendly)")
    else:
        improvements.append("Use action verbs like Developed, Built, Optimized")

    return {
        "score": final_score,
        "strengths": strengths,
        "improvements": improvements,
        "skills_found": found_skills,
        "verbs_found": found_verbs
    }