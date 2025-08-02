
import React from 'react';
import { WandIcon } from './icons/WandIcon';

export const Header: React.FC = () => (
  <header className="text-center">
    <div className="flex items-center justify-center gap-4">
      <WandIcon className="w-10 h-10 text-indigo-400" />
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
        AI Image Upscaler
      </h1>
    </div>
    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
      Transform your low-resolution images into high-quality masterpieces. Upload an image to begin the magic.
    </p>
  </header>
);
