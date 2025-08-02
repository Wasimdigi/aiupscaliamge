
import React from 'react';

export const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center p-10 bg-gray-800/50 rounded-lg">
    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-400"></div>
    <h3 className="mt-6 text-xl font-semibold text-gray-200">Enhancing Image...</h3>
    <p className="mt-2 text-gray-400">The AI is working its magic. This may take a moment.</p>
  </div>
);
