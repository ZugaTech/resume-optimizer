import React from 'react';
import { FeedbackItem } from '../api/client';
import { AlertTriangle, AlertCircle, Info, ArrowRight } from 'lucide-react';

export const FeedbackList: React.FC<{ feedbacks: FeedbackItem[] }> = ({ feedbacks }) => {
    const getIcon = (severity: string) => {
        switch (severity.toLowerCase()) {
            case 'high': return <AlertTriangle className="text-red-500" size={20} />;
            case 'medium': return <AlertCircle className="text-yellow-500" size={20} />;
            default: return <Info className="text-blue-500" size={20} />;
        }
    };

    const getColor = (severity: string) => {
        switch (severity.toLowerCase()) {
            case 'high': return 'border-red-200 bg-red-50';
            case 'medium': return 'border-yellow-200 bg-yellow-50';
            default: return 'border-blue-200 bg-blue-50';
        }
    };

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-800 mb-4 px-1">Actionable Feedback</h3>

            {feedbacks.map((item, idx) => (
                <div key={idx} className={`border rounded-xl p-5 ${getColor(item.severity)}`}>
                    <div className="flex items-start gap-3">
                        <div className="mt-0.5">{getIcon(item.severity)}</div>
                        <div className="flex-1">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                                    {item.category} • {item.severity} Priority
                                </span>
                            </div>

                            <h4 className="font-semibold text-gray-900 text-base mb-2">{item.issue}</h4>
                            <p className="text-gray-700 text-sm mb-4 leading-relaxed">{item.actionable_suggestion}</p>

                            {(item.original_text || item.improved_text) && (
                                <div className="bg-white rounded-lg p-4 border border-gray-200 text-sm font-mono mt-3">
                                    {item.original_text && (
                                        <div className="text-red-700 mb-2">
                                            <span className="select-none text-red-300 mr-2">-</span> {item.original_text}
                                        </div>
                                    )}
                                    {item.improved_text && (
                                        <div className="text-green-700">
                                            <span className="select-none text-green-300 mr-2">+</span> {item.improved_text}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
