
import React, { useState, useCallback } from 'react';
import { ControlPanel } from './components/ControlPanel';
import { ImageViewer } from './components/ImageViewer';
import { generateVisualization } from './services/geminiService';
import { VisualizationTarget } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState<string>('');

  const handleImageUpload = (base64Image: string) => {
    setOriginalImage(base64Image);
    setGeneratedImage(null);
    setError(null);
  };

  const getPromptForTarget = (target: VisualizationTarget, imageType: 'product' | 'scene'): string => {
    const mainSubject = imageType === 'product' ? 'this product image' : 'the main subject of this image';
    switch (target) {
      case 'mug':
        return `Create a high-quality, photorealistic image of a white coffee mug with ${mainSubject} printed on it. The mug should be on a clean, modern tabletop with soft lighting.`;
      case 'billboard':
        return `Generate a photorealistic image of ${mainSubject} displayed on a large billboard in a bustling, modern city square like Times Square during the day.`;
      case 't-shirt':
        return `Create a realistic photo of a person wearing a plain black t-shirt with ${mainSubject} featured prominently on the chest. The photo should be a lifestyle shot.`;
      default:
        return `Visualize ${mainSubject} in a creative way.`;
    }
  };

  const runGeneration = useCallback(async (baseImage: string, prompt: string, message: string) => {
    setIsLoading(true);
    setLoadingMessage(message);
    setError(null);
    try {
      const newImage = await generateVisualization(baseImage, prompt);
      setGeneratedImage(newImage);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, []);

  const handleGenerate = useCallback((target: VisualizationTarget) => {
    if (!originalImage) {
      setError('Please upload a product image first.');
      return;
    }
    const prompt = getPromptForTarget(target, 'product');
    runGeneration(originalImage, prompt, `Placing product on ${target}...`);
  }, [originalImage, runGeneration]);

  const handleEdit = useCallback(() => {
    if (!generatedImage) {
      setError('Please generate an image before editing.');
      return;
    }
    if (!editPrompt.trim()) {
      setError('Please enter an edit instruction.');
      return;
    }
    runGeneration(generatedImage, editPrompt, 'Applying edits...');
  }, [generatedImage, editPrompt, runGeneration]);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-900 text-gray-100 font-sans">
      <header className="md:hidden flex items-center justify-center p-4 border-b border-gray-700">
          <h1 className="text-2xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Product Visualizer AI</h1>
      </header>
      <aside className="w-full md:w-96 lg:w-[400px] bg-gray-800/50 p-6 flex flex-col space-y-6 border-r border-gray-700/50 shrink-0">
        <ControlPanel
          originalImage={originalImage}
          onImageUpload={handleImageUpload}
          onGenerate={handleGenerate}
          onEdit={handleEdit}
          editPrompt={editPrompt}
          setEditPrompt={setEditPrompt}
          isLoading={isLoading}
        />
      </aside>
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        <ImageViewer 
            imageUrl={generatedImage} 
            isLoading={isLoading} 
            loadingText={loadingMessage} 
        />
        {error && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-red-500/90 text-white py-2 px-4 rounded-lg shadow-lg">
            {error}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
