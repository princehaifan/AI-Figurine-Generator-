
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import { generateFigurineImage } from './services/geminiService';

const App: React.FC = () => {
  const [originalImageFile, setOriginalImageFile] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  const aspectRatios = ['1:1', '16:9', '9:16'];

  const handleImageSelect = (file: File) => {
    setOriginalImageFile(file);
    setGeneratedImageUrl(null);
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!originalImageFile) {
      setError("Please upload an image first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const generatedImage = await generateFigurineImage(originalImageFile, aspectRatio);
      setGeneratedImageUrl(generatedImage);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Generation failed: ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [originalImageFile, aspectRatio]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="flex flex-col items-center p-6 bg-slate-800/50 rounded-2xl shadow-lg border border-slate-700">
              <ImageUploader 
                onImageSelect={handleImageSelect} 
                previewUrl={originalImagePreview} 
                disabled={isLoading}
              />
              
              <div className="mt-6 w-full max-w-sm">
                <label className="block text-sm font-medium text-slate-400 mb-2 text-center" id="aspect-ratio-label">
                  Aspect Ratio
                </label>
                <div role="group" aria-labelledby="aspect-ratio-label" className="grid grid-cols-3 gap-2 rounded-lg bg-slate-900 p-1">
                  {aspectRatios.map((ratio) => (
                    <button
                      key={ratio}
                      type="button"
                      onClick={() => !isLoading && setAspectRatio(ratio)}
                      disabled={isLoading}
                      aria-pressed={aspectRatio === ratio}
                      className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 ${
                        aspectRatio === ratio ? 'bg-indigo-600 text-white shadow' : 'bg-transparent text-slate-300 hover:bg-slate-700/50'
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleGenerateClick}
                disabled={!originalImageFile || isLoading}
                className="mt-6 w-full max-w-sm bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg disabled:shadow-none"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </span>
                ) : 'Generate Figurine'}
              </button>
            </div>

            <ResultDisplay
              imageUrl={generatedImageUrl}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
