
import React from 'react';

interface ResultDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ imageUrl, isLoading, error }) => {
  const Placeholder = () => (
    <div className="text-center text-slate-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6.586 4.414l-1.414 1.414M4 12H2m17.414-6.586l-1.414-1.414M12 20v-1m6-11a6 6 0 11-12 0 6 6 0 0112 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 14a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
      <h3 className="text-xl font-semibold text-slate-300">Your Figurine Awaits</h3>
      <p className="mt-2">The generated image will appear here once you upload a character and start the process.</p>
    </div>
  );

  const Loader = () => (
    <div className="text-center">
        <div role="status" className="flex justify-center items-center">
            <svg aria-hidden="true" className="w-12 h-12 text-slate-600 animate-spin fill-indigo-600" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
                <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0492C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5424 39.6781 93.9676 39.0409Z" fill="currentFill"/>
            </svg>
            <span className="sr-only">Loading...</span>
        </div>
        <p className="mt-4 text-slate-400">Generating your figurine...</p>
        <p className="text-sm text-slate-500">This can take a moment. Please wait.</p>
    </div>
  );

  const ErrorDisplay = () => (
    <div className="text-center text-red-400 bg-red-900/20 p-4 rounded-lg">
      <h3 className="text-xl font-semibold">Generation Failed</h3>
      <p className="mt-2">{error}</p>
    </div>
  );

  return (
    <div className="w-full aspect-square rounded-2xl border border-slate-700 bg-slate-800/50 p-6 flex justify-center items-center shadow-lg">
      {isLoading ? <Loader /> : error ? <ErrorDisplay /> : imageUrl ? 
        <img src={imageUrl} alt="Generated Figurine" className="max-h-full max-w-full object-contain rounded-lg shadow-2xl" /> 
        : <Placeholder />
      }
    </div>
  );
};

export default ResultDisplay;
