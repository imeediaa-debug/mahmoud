import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import { ImageUploader, ResultDisplay } from './components/ImageDisplay';
import SettingsPanel from './components/ControlsPanel';
import { fileToDataUrl } from './utils/fileUtils';

// A placeholder image to simulate the AI generation result.
const PLACEHOLDER_RESULT_URL = 'https://storage.googleapis.com/maker-studio-project-media-prod/media/exports/1719523200000/1719524458514/images/1719524584213.png';


interface ImageSettings {
  lighting: string;
  perspective: string;
}

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [styleReferenceImage, setStyleReferenceImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [settings, setSettings] = useState<ImageSettings>({
    lighting: 'natural',
    perspective: 'front',
  });

  const handleImageUpload = useCallback(async (file: File) => {
    try {
      const dataUrl = await fileToDataUrl(file);
      setUploadedImage(dataUrl);
      setGeneratedImage(null); // Clear previous result on new upload
    } catch (error) {
      console.error("Error converting file to data URL:", error);
      // Handle error display to the user here
    }
  }, []);

  const handleStyleImageUpload = useCallback(async (file: File) => {
    try {
      const dataUrl = await fileToDataUrl(file);
      setStyleReferenceImage(dataUrl);
    } catch (error) {
      console.error("Error converting style file to data URL:", error);
    }
  }, []);

  const handleGenerate = useCallback(() => {
    if (!uploadedImage) return;

    setIsLoading(true);
    setGeneratedImage(null);
    
    // Simulate API call for image generation
    setTimeout(() => {
      setGeneratedImage(PLACEHOLDER_RESULT_URL);
      setIsLoading(false);
    }, 2000);
  }, [uploadedImage]);

  return (
    <div 
      className="min-h-screen w-full p-4 sm:p-6 lg:p-8"
      style={{
        background: 'radial-gradient(circle at top left, rgba(59, 130, 246, 0.15), transparent 30%), radial-gradient(circle at bottom right, rgba(139, 92, 246, 0.15), transparent 40%)',
        backgroundColor: '#0a0a0a'
      }}
    >
      <Header />
      <main className="max-w-7xl mx-auto mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <ImageUploader onImageUpload={handleImageUpload} uploadedImage={uploadedImage} />
        </div>
        <div className="lg:col-span-4">
          <ResultDisplay generatedImage={generatedImage} isLoading={isLoading} />
        </div>
        <div className="lg:col-span-4">
          <SettingsPanel
            onGenerate={handleGenerate}
            onStyleImageUpload={handleStyleImageUpload}
            styleReferenceImage={styleReferenceImage}
            onSettingsChange={setSettings}
            isLoading={isLoading}
            isGenerateDisabled={!uploadedImage}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
