# groq_service.py
from groq import Groq
import os
import re
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Get API key from environment variable
GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY not found in .env file. Please check your .env file.")

# Initialize Groq client
client = Groq(api_key=GROQ_API_KEY)

def get_groq_resume_score(text):
    prompt = f"""
You are a professional HR resume reviewer.

Analyze the resume and respond STRICTLY in this format:

SCORE: <number out of 100>
STRENGTHS:
- point 1
- point 2
- point 3

IMPROVEMENTS:
- point 1
- point 2
- point 3

Resume:
{text[:4000]}
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "You are a professional HR resume reviewer. Always respond in the exact format requested with SCORE, STRENGTHS, and IMPROVEMENTS sections."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.3,
            max_tokens=1024
        )
        
        return response.choices[0].message.content
    
    except Exception as e:
        print(f"Groq API Error: {e}")
        raise e

def parse_groq_response(response_text):
    """Extract score, strengths, and improvements from Groq response"""
    try:
        lines = response_text.strip().split('\n')
        score = None
        strengths = []
        improvements = []
        
        current_section = None
        
        for line in lines:
            line = line.strip()
            if not line:
                continue
                
            if line.startswith('SCORE:'):
                # Extract number from SCORE: line
                score_text = line.replace('SCORE:', '').strip()
                # Find first number in the string
                numbers = re.findall(r'\d+', score_text)
                if numbers:
                    score = int(numbers[0])
                else:
                    score = 70  # default
                    
            elif line.startswith('STRENGTHS:'):
                current_section = 'strengths'
            elif line.startswith('IMPROVEMENTS:'):
                current_section = 'improvements'
            elif line.startswith('-') and current_section == 'strengths':
                strengths.append(line[1:].strip())
            elif line.startswith('-') and current_section == 'improvements':
                improvements.append(line[1:].strip())
        
        return {
            'score': score if score else 70,
            'strengths': strengths[:3] if strengths else ['Technical skills present', 'Education listed', 'Certifications shown'],
            'improvements': improvements[:3] if improvements else ['Add more action verbs', 'Include achievements', 'Quantify results']
        }
    
    except Exception as e:
        print(f"Error parsing Groq response: {e}")
        return {
            'score': 70,
            'strengths': ['Resume submitted successfully'],
            'improvements': ['Consider adding more details']
        }