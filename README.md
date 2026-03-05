# AI Resume & GitHub Profile Optimizer

An intelligent, full-stack application designed to parse PDF resumes and GitHub repositories simultaneously, generating actionable GPT-4 ATS feedback to maximize job application alignment.

## Tech Stack
- **Backend**: FastAPI, `pypdf` (resume parsing), requests (GitHub API), OpenAI Python SDK
- **Frontend**: React, Vite, TailwindCSS, Axios
- **Orchestration**: Docker Compose

## Quick Start
1. Add `.env` in `backend/` with `OPENAI_API_KEY` (and optionally `GITHUB_TOKEN`).
2. Boot the cluster:
   ```bash
   docker-compose up --build
   ```
3. Open `http://localhost:3001` in your browser.

## Key Features
- **Multi-modal Analysis**: Correlates stated resume skills with actual public GitHub repository languages and metrics (stars/forks).
- **Format-Aware Suggestions**: The AI automatically rewrites passive, low-impact bullet points into quantifiable STAR-format achievements.
- **Micro-Targeting**: Providing a target job description actively restructures focus toward relevant keywords.
