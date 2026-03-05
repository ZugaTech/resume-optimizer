from pydantic import BaseModel
from typing import List, Optional

class ATSScore(BaseModel):
    overall_score: int
    keyword_match: int
    formatting: int
    impact: int

class FeedbackItem(BaseModel):
    category: str # "Resume" | "GitHub" | "General"
    severity: str # "High" | "Medium" | "Low"
    issue: str
    actionable_suggestion: str
    original_text: Optional[str] = None
    improved_text: Optional[str] = None

class AnalysisResult(BaseModel):
    job_title: Optional[str]
    ats_score: ATSScore
    feedbacks: List[FeedbackItem]
    detected_skills: List[str]
    missing_skills: List[str]
    summary_evaluation: str
