
import React from 'react';
import { VisualizationTarget } from '../types';
import { ImageUploader } from './ImageUploader';
import { MugIcon, BillboardIcon, TshirtIcon, WandIcon } from './IconComponents';

interface ControlPanelProps {
  originalImage: string | null;
  onImageUpload: (base64: string) => void;
  onGenerate: (target: VisualizationTarget) => void;
  onEdit: () => void;
  editPrompt: string;
  setEditPrompt: (prompt: string) => void;
  isLoading: boolean;
}

const Section: React.FC<{ title: string; step: number; children: React.ReactNode }> = ({ title, step, children }) => (
    <div className="space-y-4">
        <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20 text-purple-400 font-bold">{step}</div>
            <h2 className="text-xl font-semibold text-gray-200">{title}</h2>
        </div>
        <div>{children}</div>
    </div>
);

const TargetButton: React.FC<{ onClick: () => void; disabled: boolean; children: React.ReactNode }> = ({ onClick, disabled, children }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className="flex-1 flex flex-col items-center justify-center p-4 bg-gray-700/50 rounded-lg border border-gray-600 hover:bg-purple-500/20 hover:border-purple-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-gray-700/50 disabled:hover:border-gray-600"
    >
        {children}
    </button>
);


export const ControlPanel: React.FC<ControlPanelProps> = ({
  originalImage,
  onImageUpload,
  onGenerate,
  onEdit,
  editPrompt,
  setEditPrompt,
  isLoading,
}) => {
  return (
    <div className="flex flex-col h-full space-y-8">
        <div className="hidden md:block">
            <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Product Visualizer AI</h1>
            <p className="text-gray-400 mt-1">Bring your products to life.</p>
        </div>
        
        <Section title="Upload Image" step={1}>
            <ImageUploader onImageUpload={onImageUpload} disabled={isLoading} />
            {originalImage && (
                <div className="mt-4 p-2 bg-gray-700/50 rounded-lg border border-gray-600">
                    <img src={originalImage} alt="Uploaded product" className="rounded w-full h-auto max-h-40 object-contain"/>
                </div>
            )}
        </Section>

        <Section title="Visualize Product" step={2}>
            <div className="flex space-x-3">
                <TargetButton onClick={() => onGenerate('t-shirt')} disabled={!originalImage || isLoading}>
                    <TshirtIcon className="w-8 h-8 mb-2 text-gray-300" />
                    <span className="text-sm">T-Shirt</span>
                </TargetButton>
                <TargetButton onClick={() => onGenerate('mug')} disabled={!originalImage || isLoading}>
                    <MugIcon className="w-8 h-8 mb-2 text-gray-300" />
                    <span className="text-sm">Mug</span>
                </TargetButton>
                <TargetButton onClick={() => onGenerate('billboard')} disabled={!originalImage || isLoading}>
                    <BillboardIcon className="w-8 h-8 mb-2 text-gray-300" />
                    <span className="text-sm">Billboard</span>
                </TargetButton>
            </div>
        </Section>

        <Section title="Edit with AI" step={3}>
             <div className="flex flex-col space-y-3">
                <textarea
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    placeholder="e.g., 'Add a retro filter' or 'Change the background to a beach scene'"
                    className="w-full p-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none h-24"
                    disabled={!originalImage || isLoading}
                />
                <button
                    onClick={onEdit}
                    disabled={!originalImage || isLoading}
                    className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <WandIcon className="w-5 h-5 mr-2" />
                    Apply Edit
                </button>
            </div>
        </Section>
        <div className="flex-grow"></div>
         <footer className="text-center text-xs text-gray-500">
            <p>Powered by Gemini</p>
        </footer>
    </div>
  );
};
