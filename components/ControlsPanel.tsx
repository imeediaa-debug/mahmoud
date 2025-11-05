import React, { useCallback, useState } from 'react';

interface SettingsPanelProps {
  onGenerate: () => void;
  onStyleImageUpload: (file: File) => void;
  styleReferenceImage: string | null;
  onSettingsChange: (settings: { lighting: string; perspective: string }) => void;
  isLoading: boolean;
  isGenerateDisabled: boolean;
}

interface CustomSelectProps {
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    options: { value: string; label: string }[];
    // Fix: Add name prop to CustomSelectProps to fix TypeScript error.
    name: string;
}

const CustomSelect: React.FC<CustomSelectProps> = ({ label, value, onChange, options, name }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>
        <div className="relative">
            <select 
                value={value}
                onChange={onChange}
                // Fix: Pass name prop to the select element.
                name={name}
                className="appearance-none w-full bg-black/30 border border-dark-border rounded-md pl-3 pr-8 py-2 text-white focus:outline-none focus:ring-2 focus:ring-brand-blue/50 transition-colors"
            >
                {options.map(option => (
                    <option key={option.value} value={option.value} className="bg-dark-bg text-white">{option.label}</option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
        </div>
    </div>
);


const SettingsPanel: React.FC<SettingsPanelProps> = ({ 
  onGenerate, 
  onStyleImageUpload, 
  styleReferenceImage,
  onSettingsChange, 
  isLoading,
  isGenerateDisabled
}) => {
    const [settings, setSettings] = useState({ lighting: 'natural', perspective: 'front' });

    const handleSettingChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newSettings = { ...settings, [e.target.name]: e.target.value };
        setSettings(newSettings);
        onSettingsChange(newSettings);
    };
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onStyleImageUpload(e.target.files[0]);
        }
    };
  
    return (
        <div className="bg-dark-card border border-dark-border rounded-2xl h-full p-6 flex flex-col backdrop-blur-xl">
            <h2 className="text-lg font-semibold mb-6">Settings</h2>
            
            <div className="space-y-6 flex-grow">
                <CustomSelect
                    label="Lighting Style"
                    name="lighting"
                    value={settings.lighting}
                    onChange={handleSettingChange}
                    options={[
                        { value: 'natural', label: 'Natural' },
                        { value: 'studio', label: 'Studio' },
                        { value: 'warm', label: 'Warm' },
                        { value: 'cool', label: 'Cool' },
                    ]}
                />
                <CustomSelect
                    label="Camera Perspective"
                    name="perspective"
                    value={settings.perspective}
                    onChange={handleSettingChange}
                    options={[
                        { value: 'front', label: 'Front View' },
                        { value: 'side', label: 'Side View' },
                        { value: 'top', label: 'Top-Down View' },
                        { value: 'perspective', label: 'Perspective Angle' },
                    ]}
                />
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Style Reference (Optional)</label>
                  <input type="file" id="style-upload" className="hidden" accept="image/*" onChange={handleFileChange} />
                  <label htmlFor="style-upload" className="w-full h-24 flex items-center justify-center border-2 border-dashed border-dark-border rounded-md cursor-pointer hover:border-brand-purple/50 transition-colors">
                    {styleReferenceImage ? (
                      <img src={styleReferenceImage} alt="Style reference" className="w-full h-full object-contain p-1" />
                    ) : (
                      <div className="text-center text-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mx-auto mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                        <p className="text-xs">Upload Style</p>
                      </div>
                    )}
                  </label>
                </div>
            </div>

            <button
                type="button"
                onClick={onGenerate}
                disabled={isLoading || isGenerateDisabled}
                className="w-full mt-8 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-semibold rounded-lg shadow-sm text-white bg-gradient-to-r from-brand-blue to-brand-purple hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple/50 focus:ring-offset-dark-bg disabled:opacity-50 disabled:cursor-not-allowed transition-opacity duration-300"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : (
                    'Generate Result'
                )}
            </button>
        </div>
    );
};

export default SettingsPanel;