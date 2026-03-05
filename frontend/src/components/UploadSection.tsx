import React, { useCallback } from 'react';
import { UploadCloud } from 'lucide-react';

interface Props {
    onFileSelect: (file: File) => void;
    selectedFile: File | null;
}

export const UploadSection: React.FC<Props> = ({ onFileSelect, selectedFile }) => {
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            const file = e.dataTransfer.files[0];
            if (file.type === 'application/pdf') {
                onFileSelect(file);
            } else {
                alert("Please upload a PDF file.");
            }
        }
    }, [onFileSelect]);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onFileSelect(e.target.files[0]);
        }
    };

    return (
        <div
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-gray-50 transition-colors cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => document.getElementById('file-upload')?.click()}
        >
            <input
                id="file-upload"
                type="file"
                className="hidden"
                accept=".pdf"
                onChange={handleFileInput}
            />

            <div className="flex justify-center mb-4">
                <UploadCloud className="w-12 h-12 text-blue-500" />
            </div>

            {selectedFile ? (
                <p className="text-lg font-semibold text-gray-800">{selectedFile.name}</p>
            ) : (
                <>
                    <p className="text-lg font-semibold text-gray-800 mb-1">Upload your Resume</p>
                    <p className="text-sm text-gray-500">Drag and drop your PDF here, or click to browse</p>
                </>
            )}
        </div>
    );
};
