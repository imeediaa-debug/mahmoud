import React, { useCallback, useState } from 'react';
import Spinner from './Spinner';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className }) => (
  <div className={`bg-dark-card border border-dark-border rounded-2xl h-full flex flex-col backdrop-blur-xl ${className}`}>
    <h2 className="text-lg font-semibold p-4 border-b border-dark-border">{title}</h2>
    <div className="p-4 flex-grow flex items-center justify-center">
      {children}
    </div>
  </div>
);

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  uploadedImage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, uploadedImage }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageUpload(e.dataTransfer.files[0]);
    }
  }, [onImageUpload]);

  const handleDragEvents = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    handleDragEvents(e);
    setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    handleDragEvents(e);
    setIsDragging(false);
  };

  return (
    <Card title="Uploaded Product">
      <div 
        className="w-full h-full aspect-square"
        onDrop={handleDrop}
        onDragOver={handleDragEvents}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
      >
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="image/*"
          onChange={handleFileChange}
        />
        {uploadedImage ? (
          <div className="w-full h-full rounded-lg overflow-hidden">
            <img src={uploadedImage} alt="Uploaded product" className="w-full h-full object-contain" />
          </div>
        ) : (
          <label
            htmlFor="file-upload"
            className={`w-full h-full flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
              ${isDragging ? 'border-brand-blue bg-brand-blue/10 shadow-glow-blue' : 'border-dark-border hover:border-brand-blue hover:bg-white/5'}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-gray-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
            <p className="text-gray-400 text-sm">Drag & drop or <span className="font-semibold text-brand-blue">click to upload</span></p>
          </label>
        )}
      </div>
    </Card>
  );
};


interface ResultDisplayProps {
  generatedImage: string | null;
  isLoading: boolean;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ generatedImage, isLoading }) => {
  return (
    <Card title="AI-Generated Result">
      <div className="w-full h-full aspect-square flex items-center justify-center">
        {isLoading && <Spinner />}
        {!isLoading && generatedImage && (
          <div className="w-full h-full rounded-lg overflow-hidden">
            <img src={generatedImage} alt="AI Generated result" className="w-full h-full object-contain" />
          </div>
        )}
        {!isLoading && !generatedImage && (
          <div className="text-center text-gray-500">
             <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
            <p>Your result will appear here</p>
          </div>
        )}
      </div>
    </Card>
  );
};
