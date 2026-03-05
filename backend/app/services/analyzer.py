import os
import json
from openai import OpenAI
from app.models import AnalysisResult

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

SYSTEM_PROMPT = """You are an elite Tech Recruiter and ATS Optimization Expert. The user will provide you with the text of their resume, and optionally their GitHub profile data.
Analyze both deeply. 

Evaluate the resume on:
1. Impact (Quantifiable achievements)
2. Keyword Match (ATS friendly)
3. Formatting / Clarity

Evaluate GitHub:
Look for project depth, languages aligned with their resume, and overall impact.

Return exclusively a JSON object adhering exactly to the following schema:
{
  "job_title": "Inferred primary role (e.g. Senior Backend Engineer)",
  "ats_score": {
    "overall_score": 0-100,
    "keyword_match": 0-100,
    "formatting": 0-100,
    "impact": 0-100
  },
  "feedbacks": [
    {
      "category": "Resume|GitHub|General",
      "severity": "High|Medium|Low",
      "issue": "What's wrong",
      "actionable_suggestion": "How to fix it",
      "original_text": "Optional existing bullet point",
      "improved_text": "Optional rewritten bullet point"
    }
  ],
  "detected_skills": ["Python", "React", ...],
  "missing_skills": ["Docker", "CI/CD", ...],
  "summary_evaluation": "A short 2 paragraph summary of their profile strength."
}
"""

def analyze_profile(resume_text: str, github_data: dict = None, job_description: str = None) -> AnalysisResult:
    content = f"--- RESUME DATA ---\n{resume_text}\n"
    if github_data and "error" not in github_data:
        content += f"\n--- GITHUB DATA ---\n{json.dumps(github_data, indent=2)}\n"
    if job_description:
        content += f"\n--- TARGET JOB DESCRIPTION ---\n{job_description}\n"

    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": content}
            ],
            response_format={"type": "json_object"},
            temperature=0.2
        )
        
        json_res = json.loads(response.choices[0].message.content)
        return AnalysisResult(**json_res)
        
    except Exception as e:
        print(f"Error calling OpenAI API: {e}")
        # Return empty safe mock on failure
        return AnalysisResult(
            job_title="Unknown",
            ats_score={"overall_score": 0, "keyword_match": 0, "formatting": 0, "impact": 0},
            feedbacks=[{"category": "General", "severity": "High", "issue": "Analysis Failed", "actionable_suggestion": str(e)}],
            detected_skills=[], missing_skills=[], summary_evaluation="Analysis failed due to an API error."
        )
