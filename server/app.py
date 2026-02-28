from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import re

from resume_parser import extract_resume_text
from resume_scoring import score_resume
from groq_service import get_groq_resume_score, parse_groq_response

app = Flask(__name__)
CORS(app)

# Available Groq models (as of 2026)
GROQ_MODELS = {
    "llama33-70b": "llama-3.3-70b-versatile",  # Recommended
    "llama31-8b": "llama-3.1-8b-instant",      # Fast option
    "gemma2-9b": "gemma2-9b-it",                # Google's model
    "llama32-90b": "llama-3.2-90b-text-preview" # Powerful option
}

@app.route("/")
def home():
    return "Charm Resume Backend Running!"

@app.route("/analyze", methods=["POST"])
def analyze_resume():
    if "resume" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["resume"]
    print("Received file:", file.filename)

    # Get selected model from request (optional)
    model_choice = request.form.get("model", "llama33-70b")
    selected_model = GROQ_MODELS.get(model_choice, GROQ_MODELS["llama33-70b"])

    # 1️⃣ Extract resume text
    resume_text = extract_resume_text(file)

    print("\n------ Extracted Resume Text ------")
    print(resume_text[:500])
    print("-----------------------------------\n")

    # 2️⃣ NLP scoring
    nlp_result = score_resume(resume_text)
    print("NLP Score:", nlp_result["score"])

    # 3️⃣ Groq API call with retry logic
    groq_feedback = None
    groq_parsed = None
    groq_score = None
    groq_model_used = selected_model

    try:
        print(f"\nCalling Groq API with model: {selected_model}...")
        groq_response = get_groq_resume_score(resume_text)
        
        print("\n------ Groq Feedback ------")
        print(groq_response[:500] + "..." if len(groq_response) > 500 else groq_response)
        print("----------------------------\n")
        
        # Parse Groq response
        groq_parsed = parse_groq_response(groq_response)
        
        if groq_parsed and groq_parsed['score']:
            groq_score = groq_parsed['score']
            print("Groq Score:", groq_score)
            
            # Calculate weighted average (you can adjust weights)
            nlp_weight = 0.4
            groq_weight = 0.6
            
            final_score = int((nlp_result["score"] * nlp_weight) + (groq_score * groq_weight))
            print(f"Weighted Score: NLP({nlp_result['score']}*{nlp_weight}) + Groq({groq_score}*{groq_weight}) = {final_score}")
        else:
            final_score = nlp_result["score"]
            print("Could not parse Groq score, using NLP score only")
            
        groq_feedback = groq_response

    except Exception as e:
        print("⚠️ Groq unavailable:", str(e))
        groq_feedback = "Groq review temporarily unavailable. Please try again later."
        final_score = nlp_result["score"]
        groq_model_used = "failed"

    # 4️⃣ Send response to React
    response_data = {
        "score": final_score,
        "strengths": nlp_result["strengths"],
        "improvements": nlp_result["improvements"],
        "skills_found": nlp_result.get("skills_found", []),
        "verbs_found": nlp_result.get("verbs_found", []),
        "ai_review": groq_feedback,
        "ai_provider": "groq",
        "ai_model": groq_model_used
    }
    
    # Add parsed Groq data if available
    if groq_parsed:
        response_data["ai_strengths"] = groq_parsed.get("strengths", [])
        response_data["ai_improvements"] = groq_parsed.get("improvements", [])
        response_data["ai_score"] = groq_parsed.get("score")

    return jsonify(response_data)

@app.route("/models", methods=["GET"])
def get_available_models():
    """Endpoint to get available Groq models"""
    return jsonify({
        "models": [
            {"id": "llama33-70b", "name": "Llama 3.3 70B", "description": "Most versatile, recommended"},
            {"id": "llama31-8b", "name": "Llama 3.1 8B", "description": "Fastest, good for quick analysis"},
            {"id": "gemma2-9b", "name": "Gemma 2 9B", "description": "Google's model, balanced"},
            {"id": "llama32-90b", "name": "Llama 3.2 90B", "description": "Most powerful, detailed analysis"}
        ]
    })


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=False)