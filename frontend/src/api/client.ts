import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8002/api';

export const apiClient = axios.create({
    baseURL: API_URL,
});

export interface FeedbackItem {
    category: string;
    severity: string;
    issue: string;
    actionable_suggestion: string;
    original_text?: string;
    improved_text?: string;
}

export interface ATSScore {
    overall_score: number;
    keyword_match: number;
    formatting: number;
    impact: number;
}

export interface AnalysisResult {
    job_title?: string;
    ats_score: ATSScore;
    feedbacks: FeedbackItem[];
    detected_skills: string[];
    missing_skills: string[];
    summary_evaluation: string;
}

export const analyzeProfile = async (
    resumeFile?: File,
    resumeText?: string,
    githubUsername?: string,
    jobDescription?: string
): Promise<AnalysisResult> => {
    const formData = new FormData();

    if (resumeFile) {
        formData.append('resume', resumeFile);
    } else if (resumeText) {
        formData.append('resume_text_raw', resumeText);
    }

    if (githubUsername) {
        formData.append('github_username', githubUsername);
    }
    if (jobDescription) {
        formData.append('job_description', jobDescription);
    }

    const response = await apiClient.post<AnalysisResult>('/analyze', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};
