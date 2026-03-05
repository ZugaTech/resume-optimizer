import React, { useState } from 'react';
import { UploadSection } from './components/UploadSection';
import { GitHubInput } from './components/GitHubInput';
import { ScoreDashboard } from './components/ScoreDashboard';
import { FeedbackList } from './components/FeedbackList';
import { analyzeProfile, AnalysisResult } from './api/client';
import { Loader2, Rocket } from 'lucide-react';

function App() {
    const [file, setFile] = useState<File | null>(null);
    const [github, setGithub] = useState('');
    const [jobDesc, setJobDesc] = useState('');

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!file) {
            setError("Please upload a PDF resume first.");
            return;
        }

        setLoading(true);
        setError('');

        try {
            const res = await analyzeProfile(file, undefined, github, jobDesc);
            setResult(res);
        } catch (err: any) {
            setError(err.response?.data?.detail || err.message || "An error occurred during analysis.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pb-20">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 py-6 px-8 sticky top-0 z-10 shadow-sm">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-blue-600 p-2 rounded-lg text-white">
                            <Rocket size={24} />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">AI Resume Optimizer</h1>
                    </div>
                    <div className="text-sm font-medium text-gray-500">
                        Powered by GPT-4o & GitHub
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto mt-10 px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Left Column (Inputs) */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">1. Upload Resume</h2>
                            <UploadSection onFileSelect={setFile} selectedFile={file} />
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">2. Add Context</h2>
                            <GitHubInput
                                githubUsername={github}
                                setGithubUsername={setGithub}
                                jobDescription={jobDesc}
                                setJobDescription={setJobDesc}
                            />
                        </div>

                        {error && (
                            <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg text-sm font-medium">
                                {error}
                            </div>
                        )}

                        <button
                            onClick={handleAnalyze}
                            disabled={loading || !file}
                            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                        >
                            {loading ? <><Loader2 size={20} className="animate-spin" /> Analyzing Profile...</> : 'Generate ATS Analysis'}
                        </button>
                    </div>

                    {/* Right Column (Results) */}
                    <div className="lg:col-span-7">
                        {result ? (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <ScoreDashboard score={result.ats_score} jobTitle={result.job_title} />

                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-8">
                                    <h3 className="text-lg font-bold text-gray-800 mb-3">Executive Summary</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        {result.summary_evaluation}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-8">
                                    <div className="bg-white p-4 rounded-xl border border-green-200">
                                        <h4 className="text-sm font-bold text-green-800 mb-2 uppercase tracking-wide">Detected Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {result.detected_skills.map(s => (
                                                <span key={s} className="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-md font-semibold">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="bg-white p-4 rounded-xl border border-red-200">
                                        <h4 className="text-sm font-bold text-red-800 mb-2 uppercase tracking-wide">Missing Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {result.missing_skills.map(s => (
                                                <span key={s} className="px-2 py-1 bg-red-50 text-red-700 text-xs rounded-md font-semibold">{s}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <FeedbackList feedbacks={result.feedbacks} />
                            </div>
                        ) : (
                            <div className="h-full border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center text-gray-400 p-12 min-h-[400px]">
                                <Rocket size={48} className="mb-4 opacity-50" />
                                <p className="text-lg font-medium text-center">
                                    Upload your resume and hit Analyze<br />to see your ATS breakdown.
                                </p>
                            </div>
                        )}
                    </div>

                </div>
            </main>
        </div>
    );
}

export default App;
