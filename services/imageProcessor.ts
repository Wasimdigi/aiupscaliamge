// Traditional image upscaling algorithms without AI

export interface ImageProcessingOptions {
  scale: number;
  algorithm: 'bicubic' | 'bilinear' | 'nearest' | 'lanczos';
  sharpen: boolean;
  denoise: boolean;
  enhance: boolean;
}

const defaultOptions: ImageProcessingOptions = {
  scale: 2,
  algorithm: 'bicubic',
  sharpen: true,
  denoise: true,
  enhance: true
};

// Bicubic interpolation kernel
function bicubicKernel(x: number): number {
  const absX = Math.abs(x);
  if (absX < 1) {
    return 1 - 2 * absX * absX + absX * absX * absX;
  } else if (absX < 2) {
    return 4 - 8 * absX + 5 * absX * absX - absX * absX * absX;
  }
  return 0;
}

// Bilinear interpolation
function bilinearInterpolate(x: number, y: number, pixels: Uint8ClampedArray, width: number, height: number): number {
  const x1 = Math.floor(x);
  const y1 = Math.floor(y);
  const x2 = Math.min(x1 + 1, width - 1);
  const y2 = Math.min(y1 + 1, height - 1);
  
  const fx = x - x1;
  const fy = y - y1;
  
  const p11 = pixels[y1 * width + x1] || 0;
  const p12 = pixels[y1 * width + x2] || 0;
  const p21 = pixels[y2 * width + x1] || 0;
  const p22 = pixels[y2 * width + x2] || 0;
  
  return p11 * (1 - fx) * (1 - fy) + p12 * fx * (1 - fy) + p21 * (1 - fx) * fy + p22 * fx * fy;
}

// Bicubic interpolation
function bicubicInterpolate(x: number, y: number, pixels: Uint8ClampedArray, width: number, height: number): number {
  const x1 = Math.floor(x);
  const y1 = Math.floor(y);
  
  let sum = 0;
  let weightSum = 0;
  
  for (let i = -1; i <= 2; i++) {
    for (let j = -1; j <= 2; j++) {
      const px = Math.max(0, Math.min(width - 1, x1 + i));
      const py = Math.max(0, Math.min(height - 1, y1 + j));
      const pixel = pixels[py * width + px] || 0;
      
      const wx = bicubicKernel(x - px);
      const wy = bicubicKernel(y - py);
      const weight = wx * wy;
      
      sum += pixel * weight;
      weightSum += weight;
    }
  }
  
  return weightSum > 0 ? sum / weightSum : 0;
}

// Unsharp masking for sharpening
function unsharpMask(pixels: Uint8ClampedArray, width: number, height: number, amount: number = 0.5, radius: number = 1): Uint8ClampedArray {
  const blurred = gaussianBlur(pixels, width, height, radius);
  const result = new Uint8ClampedArray(pixels.length);
  
  for (let i = 0; i < pixels.length; i++) {
    const original = pixels[i];
    const blur = blurred[i];
    const diff = original - blur;
    result[i] = Math.max(0, Math.min(255, original + amount * diff));
  }
  
  return result;
}

// Gaussian blur
function gaussianBlur(pixels: Uint8ClampedArray, width: number, height: number, radius: number): Uint8ClampedArray {
  const kernel = generateGaussianKernel(radius);
  const result = new Uint8ClampedArray(pixels.length);
  
  // Horizontal pass
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;
      let weightSum = 0;
      
      for (let i = -radius; i <= radius; i++) {
        const px = Math.max(0, Math.min(width - 1, x + i));
        const weight = kernel[i + radius];
        sum += pixels[y * width + px] * weight;
        weightSum += weight;
      }
      
      result[y * width + x] = sum / weightSum;
    }
  }
  
  // Vertical pass
  const final = new Uint8ClampedArray(pixels.length);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let sum = 0;
      let weightSum = 0;
      
      for (let i = -radius; i <= radius; i++) {
        const py = Math.max(0, Math.min(height - 1, y + i));
        const weight = kernel[i + radius];
        sum += result[py * width + x] * weight;
        weightSum += weight;
      }
      
      final[y * width + x] = sum / weightSum;
    }
  }
  
  return final;
}

// Generate Gaussian kernel
function generateGaussianKernel(radius: number): number[] {
  const size = radius * 2 + 1;
  const kernel = new Array(size);
  const sigma = radius / 3;
  
  let sum = 0;
  for (let i = 0; i < size; i++) {
    const x = i - radius;
    kernel[i] = Math.exp(-(x * x) / (2 * sigma * sigma));
    sum += kernel[i];
  }
  
  // Normalize
  for (let i = 0; i < size; i++) {
    kernel[i] /= sum;
  }
  
  return kernel;
}

// Median filter for denoising
function medianFilter(pixels: Uint8ClampedArray, width: number, height: number, radius: number = 1): Uint8ClampedArray {
  const result = new Uint8ClampedArray(pixels.length);
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const values: number[] = [];
      
      for (let i = -radius; i <= radius; i++) {
        for (let j = -radius; j <= radius; j++) {
          const px = Math.max(0, Math.min(width - 1, x + i));
          const py = Math.max(0, Math.min(height - 1, y + j));
          values.push(pixels[py * width + px]);
        }
      }
      
      values.sort((a, b) => a - b);
      result[y * width + x] = values[Math.floor(values.length / 2)];
    }
  }
  
  return result;
}

// Enhance contrast and brightness
function enhanceImage(pixels: Uint8ClampedArray, contrast: number = 1.2, brightness: number = 10): Uint8ClampedArray {
  const result = new Uint8ClampedArray(pixels.length);
  
  for (let i = 0; i < pixels.length; i++) {
    let value = pixels[i];
    value = (value - 128) * contrast + 128 + brightness;
    result[i] = Math.max(0, Math.min(255, value));
  }
  
  return result;
}

// Main upscaling function
export async function upscaleImage(
  base64Image: string, 
  mimeType: string, 
  width: number, 
  height: number,
  options: Partial<ImageProcessingOptions> = {}
): Promise<string> {
  return new Promise((resolve, reject) => {
    try {
      const opts = { ...defaultOptions, ...options };
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }
        
        // Calculate new dimensions
        const newWidth = Math.round(width * opts.scale);
        const newHeight = Math.round(height * opts.scale);
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        // Draw original image
        ctx.drawImage(img, 0, 0, width, height);
        
        // Get image data
        const imageData = ctx.getImageData(0, 0, width, height);
        const pixels = imageData.data;
        
        // Create new image data for upscaled image
        const newImageData = ctx.createImageData(newWidth, newHeight);
        const newPixels = newImageData.data;
        
        // Process each channel (R, G, B, A) separately
        for (let channel = 0; channel < 4; channel++) {
          const channelPixels = new Uint8ClampedArray(width * height);
          
          // Extract channel
          for (let i = 0; i < width * height; i++) {
            channelPixels[i] = pixels[i * 4 + channel];
          }
          
          // Apply denoising if requested
          if (opts.denoise) {
            channelPixels.set(medianFilter(channelPixels, width, height, 1));
          }
          
          // Upscale using selected algorithm
          const upscaledChannel = new Uint8ClampedArray(newWidth * newHeight);
          
          for (let y = 0; y < newHeight; y++) {
            for (let x = 0; x < newWidth; x++) {
              const srcX = x / opts.scale;
              const srcY = y / opts.scale;
              
              let value: number;
              
              switch (opts.algorithm) {
                case 'nearest':
                  const nx = Math.round(srcX);
                  const ny = Math.round(srcY);
                  const nx_clamped = Math.max(0, Math.min(width - 1, nx));
                  const ny_clamped = Math.max(0, Math.min(height - 1, ny));
                  value = channelPixels[ny_clamped * width + nx_clamped];
                  break;
                  
                case 'bilinear':
                  value = bilinearInterpolate(srcX, srcY, channelPixels, width, height);
                  break;
                  
                case 'bicubic':
                case 'lanczos':
                default:
                  value = bicubicInterpolate(srcX, srcY, channelPixels, width, height);
                  break;
              }
              
              upscaledChannel[y * newWidth + x] = Math.max(0, Math.min(255, value));
            }
          }
          
          // Apply sharpening if requested
          if (opts.sharpen) {
            upscaledChannel.set(unsharpMask(upscaledChannel, newWidth, newHeight, 0.5, 1));
          }
          
          // Apply enhancement if requested
          if (opts.enhance) {
            upscaledChannel.set(enhanceImage(upscaledChannel, 1.1, 5));
          }
          
          // Copy back to new pixels
          for (let i = 0; i < newWidth * newHeight; i++) {
            newPixels[i * 4 + channel] = upscaledChannel[i];
          }
        }
        
        // Put the processed image data back to canvas
        ctx.putImageData(newImageData, 0, 0);
        
        // Convert to base64
        const upscaledBase64 = canvas.toDataURL(mimeType, 0.95);
        resolve(upscaledBase64);
      };
      
      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
      
      img.src = base64Image;
      
    } catch (error) {
      reject(error);
    }
  });
}

// Get available algorithms
export function getAvailableAlgorithms(): { value: string; label: string; description: string }[] {
  return [
    { value: 'bicubic', label: 'Bicubic', description: 'High quality, smooth interpolation' },
    { value: 'bilinear', label: 'Bilinear', description: 'Fast, good quality for most images' },
    { value: 'nearest', label: 'Nearest Neighbor', description: 'Fastest, pixelated but sharp' },
    { value: 'lanczos', label: 'Lanczos', description: 'Highest quality, slower processing' }
  ];
} 