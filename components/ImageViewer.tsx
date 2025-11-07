
import React from 'react';
import { WandIcon } from './IconComponents';

interface ImageViewerProps {
  imageUrl: string | null;
  isLoading: boolean;
  loadingText: string;
}

const LoadingSpinner: React.FC = () => (
    <svg className="animate-spin h-10 w-10 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export const ImageViewer: React.FC<ImageViewerProps> = ({ imageUrl, isLoading, loadingText }) => {
  return (
    <div className="w-full h-full aspect-square max-w-3xl bg-gray-900/50 rounded-2xl flex items-center justify-center border border-gray-700/50 shadow-2xl shadow-black/30 overflow-hidden">
      {isLoading ? (
        <div className="text-center">
            <LoadingSpinner />
            <p className="mt-4 text-lg font-medium text-gray-300">{loadingText || 'Generating...'}</p>
        </div>
      ) : imageUrl ? (
        <img src={imageUrl} alt="Generated Visualization" className="w-full h-full object-contain" />
      ) : (
        <div className="text-center text-gray-500">
            <WandIcon className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-gray-300">Your vision awaits</h3>
            <p className="mt-2 max-w-sm">Upload a product image and select a medium to see it come to life.</p>
        </div>
      )}
    </div>
  );
};
