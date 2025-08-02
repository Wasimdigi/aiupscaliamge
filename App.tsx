
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImageComparator } from './components/ImageComparator';
import { Loader } from './components/Loader';
import { fileToBase64, ImageDetails } from './utils/imageUtils';
import { upscaleImage, ImageProcessingOptions, getAvailableAlgorithms } from './services/imageProcessor';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageDetails | null>(null);
  const [upscaledImage, setUpscaledImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [processingOptions, setProcessingOptions] = useState<ImageProcessingOptions>({
    scale: 2,
    algorithm: 'bicubic',
    sharpen: true,
    denoise: true,
    enhance: true
  });

  const handleImageUpload = useCallback(async (file: File) => {
    setIsLoading(true);
    setError(null);
    setUpscaledImage(null);
    setOriginalImage(null);

    try {
      const imageDetails = await fileToBase64(file);
      setOriginalImage(imageDetails);

      const generatedImage = await upscaleImage(
        imageDetails.base64DataUrl, 
        imageDetails.mimeType, 
        imageDetails.width, 
        imageDetails.height,
        processingOptions
      );
      setUpscaledImage(generatedImage);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image processing.');
    } finally {
      setIsLoading(false);
    }
  }, [processingOptions]);
  
  const handleReset = () => {
    setOriginalImage(null);
    setUpscaledImage(null);
    setError(null);
    setIsLoading(false);
  };

  const handleOptionChange = (key: keyof ImageProcessingOptions, value: any) => {
    setProcessingOptions(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const algorithms = getAvailableAlgorithms();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl mx-auto">
        <Header />
        <main className="mt-8">
          {isLoading ? (
            <Loader />
          ) : error ? (
            <div className="text-center bg-red-900/50 border border-red-700 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-red-400">An Error Occurred</h3>
              <p className="mt-2 text-red-200">{error}</p>
              <button
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center px-6 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900"
              >
                Try Again
              </button>
            </div>
          ) : upscaledImage && originalImage ? (
            <ImageComparator
              originalImage={originalImage.base64DataUrl}
              upscaledImage={upscaledImage}
              onReset={handleReset}
            />
          ) : (
            <div className="space-y-6">
              {/* Processing Options */}
              <div className="bg-gray-800/50 border border-gray-700 p-6 rounded-lg">
                <h3 className="text-lg font-semibold mb-4">Processing Options</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Scale Factor */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Scale Factor</label>
                    <select
                      value={processingOptions.scale}
                      onChange={(e) => handleOptionChange('scale', Number(e.target.value))}
                      className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value={1.5}>1.5x</option>
                      <option value={2}>2x</option>
                      <option value={3}>3x</option>
                      <option value={4}>4x</option>
                    </select>
                  </div>

                  {/* Algorithm */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Algorithm</label>
                    <select
                      value={processingOptions.algorithm}
                      onChange={(e) => handleOptionChange('algorithm', e.target.value)}
                      className="w-full bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {algorithms.map(alg => (
                        <option key={alg.value} value={alg.value}>
                          {alg.label}
                        </option>
                      ))}
                    </select>
                    <p className="text-xs text-gray-400 mt-1">
                      {algorithms.find(alg => alg.value === processingOptions.algorithm)?.description}
                    </p>
                  </div>

                  {/* Enhancement Options */}
                  <div className="space-y-3">
                    <label className="block text-sm font-medium">Enhancements</label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={processingOptions.sharpen}
                          onChange={(e) => handleOptionChange('sharpen', e.target.checked)}
                          className="mr-2 rounded border-gray-600 bg-gray-700 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm">Sharpen</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={processingOptions.denoise}
                          onChange={(e) => handleOptionChange('denoise', e.target.checked)}
                          className="mr-2 rounded border-gray-600 bg-gray-700 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm">Denoise</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={processingOptions.enhance}
                          onChange={(e) => handleOptionChange('enhance', e.target.checked)}
                          className="mr-2 rounded border-gray-600 bg-gray-700 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="text-sm">Enhance Colors</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <ImageUploader onImageUpload={handleImageUpload} isLoading={isLoading} />
            </div>
          )}
        </main>
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Powered by advanced image processing algorithms. No AI API required.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
