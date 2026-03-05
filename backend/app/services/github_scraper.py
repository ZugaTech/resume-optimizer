import os
import requests
from typing import Dict, Any

GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")

def fetch_github_profile(username: str) -> Dict[str, Any]:
    """Fetches high-level profile and top repo data for a GitHub user."""
    headers = {
        "Accept": "application/vnd.github.v3+json"
    }
    if GITHUB_TOKEN:
        headers["Authorization"] = f"token {GITHUB_TOKEN}"

    try:
        # Fetch user
        user_url = f"https://api.github.com/users/{username}"
        user_res = requests.get(user_url, headers=headers)
        if user_res.status_code != 200:
            return {"error": f"Failed to fetch user. Status code {user_res.status_code}"}
        
        user_data = user_res.json()

        # Fetch top repos (by stars/pushes)
        repos_url = f"https://api.github.com/users/{username}/repos?sort=updated&per_page=5"
        repos_res = requests.get(repos_url, headers=headers)
        repos_data = repos_res.json() if repos_res.status_code == 200 else []

        repos_summary = []
        for r in repos_data:
            repos_summary.append({
                "name": r.get('name'),
                "description": r.get('description'),
                "language": r.get('language'),
                "stars": r.get('stargazers_count', 0),
                "is_fork": r.get('fork', False)
            })

        return {
            "bio": user_data.get('bio'),
            "public_repos": user_data.get('public_repos'),
            "followers": user_data.get('followers'),
            "recent_top_repos": repos_summary,
            "html_url": user_data.get('html_url')
        }
    except Exception as e:
        return {"error": str(e)}
