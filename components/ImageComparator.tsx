
import React, { useState, useRef, useEffect } from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { ResetIcon } from './icons/ResetIcon';


interface ImageComparatorProps {
  originalImage: string;
  upscaledImage: string;
  onReset: () => void;
}

export const ImageComparator: React.FC<ImageComparatorProps> = ({ originalImage, upscaledImage, onReset }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };
  
  const handleMove = (clientX: number) => {
    if (imageContainerRef.current) {
        const rect = imageContainerRef.current.getBoundingClientRect();
        let x = clientX - rect.left;
        x = Math.max(0, Math.min(x, rect.width));
        const percent = (x / rect.width) * 100;
        setSliderPosition(percent);
    }
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleMove(e.clientX);
  };
  
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
     handleMove(e.touches[0].clientX);
  };

  return (
    <div className="w-full flex flex-col items-center gap-6">
       <div className="grid grid-cols-2 gap-4 text-center w-full max-w-4xl">
            <div>
                <h3 className="text-lg font-semibold text-gray-400">Original</h3>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-indigo-400">Upscaled</h3>
            </div>
        </div>

      <div 
        ref={imageContainerRef}
        className="relative w-full max-w-4xl mx-auto aspect-video select-none cursor-ew-resize rounded-lg overflow-hidden group bg-gray-800"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        <img
          src={originalImage}
          alt="Original"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />
        <div
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={upscaledImage}
            alt="Upscaled"
            className="absolute inset-0 w-full h-full object-contain pointer-events-none"
          />
        </div>
        <div
          className="absolute top-0 bottom-0 bg-white/50 w-1 transition-opacity duration-300 opacity-50 group-hover:opacity-100"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)', pointerEvents: 'none' }}
        >
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow-lg border-2 border-gray-300 flex items-center justify-center">
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"></path></svg>
           </div>
        </div>
      </div>
      
      <div className="w-full max-w-md mt-2">
         <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
      </div>


      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-6 py-3 border border-gray-600 text-base font-medium rounded-md shadow-sm text-gray-300 bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 focus:ring-offset-gray-900 transition-all"
        >
          <ResetIcon className="w-5 h-5" />
          Start Over
        </button>
        <a
          href={upscaledImage}
          download="upscaled-image.png"
          className="inline-flex items-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 transition-all"
        >
          <DownloadIcon className="w-5 h-5" />
          Download
        </a>
      </div>
    </div>
  );
};
