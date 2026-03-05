import React from 'react';
import { Github, Briefcase } from 'lucide-react';

interface Props {
    githubUsername: string;
    setGithubUsername: (val: string) => void;
    jobDescription: string;
    setJobDescription: (val: string) => void;
}

export const GitHubInput: React.FC<Props> = ({
    githubUsername, setGithubUsername, jobDescription, setJobDescription
}) => {
    return (
        <div className="space-y-4 w-full">
            <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
                    <Github size={16} /> GitHub Username (Optional)
                </label>
                <input
                    type="text"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
                    placeholder="e.g. torvalds"
                    value={githubUsername}
                    onChange={(e) => setGithubUsername(e.target.value)}
                />
            </div>

            <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-1">
                    <Briefcase size={16} /> Target Job Description (Optional)
                </label>
                <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition h-24 resize-none"
                    placeholder="Paste the job description here for tailored ATS scoring..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                />
            </div>
        </div>
    );
};
