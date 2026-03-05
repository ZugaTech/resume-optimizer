import React from 'react';
import { ATSScore } from '../api/client';

interface Props {
    score: ATSScore;
    jobTitle?: string;
}

const ScoreCircle: React.FC<{ value: number, label: string, size?: 'large' | 'small' }> = ({ value, label, size = 'small' }) => {
    const isLarge = size === 'large';
    const color = value >= 80 ? 'text-green-500' : value >= 60 ? 'text-yellow-500' : 'text-red-500';
    const bg = value >= 80 ? 'bg-green-50' : value >= 60 ? 'bg-yellow-50' : 'bg-red-50';

    return (
        <div className={`flex flex-col items-center justify-center p-4 rounded-xl ${isLarge ? 'shadow-sm bg-white border border-gray-100' : bg}`}>
            <div className={`font-bold ${color} ${isLarge ? 'text-5xl mb-2' : 'text-3xl'}`}>
                {value}
            </div>
            <div className={`text-gray-600 font-medium ${isLarge ? 'text-base uppercase tracking-wider' : 'text-xs'}`}>
                {label}
            </div>
        </div>
    );
};

export const ScoreDashboard: React.FC<Props> = ({ score, jobTitle }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-8">
            {jobTitle && (
                <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">
                    Profile Alignment: <span className="text-blue-600">{jobTitle}</span>
                </h2>
            )}

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-1 flex flex-col justify-center">
                    <ScoreCircle value={score.overall_score} label="Overall Match" size="large" />
                </div>

                <div className="md:col-span-3 grid grid-cols-3 gap-4 h-full">
                    <ScoreCircle value={score.impact} label="Impact & Value" />
                    <ScoreCircle value={score.keyword_match} label="Keyword Match" />
                    <ScoreCircle value={score.formatting} label="Clarity & Format" />
                </div>
            </div>
        </div>
    );
};
