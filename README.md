# Image Upscaler

A powerful image upscaler built with React, TypeScript, and advanced image processing algorithms. Enhance your images using traditional computer vision techniques - no AI APIs required!

## ✨ Features

- **Advanced Upscaling**: Uses sophisticated interpolation algorithms (Bicubic, Bilinear, Lanczos)
- **Multiple Scale Factors**: Upscale images by 1.5x, 2x, 3x, or 4x
- **Smart Enhancement**: Automatic sharpening, denoising, and color enhancement
- **Real-time Processing**: See your images transform instantly in the browser
- **No External Dependencies**: Works completely offline - no API keys needed
- **Modern UI**: Beautiful, responsive interface built with Tailwind CSS
- **Multiple Algorithms**: Choose from different upscaling methods for different use cases

## 🚀 Quick Start

### Prerequisites

- Node.js (version 18 or higher)
- Modern web browser with Canvas API support

### Installation

1. **Clone or download the project**
   ```bash
   git clone <your-repo-url>
   cd image-upscaler
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Building for Production

### Option 1: Static Build (Recommended)

```bash
# Build the application
npm run build

# Preview the build
npm run preview
```

The built files will be in the `dist` folder. Upload these to any web server.

### Option 2: Node.js Server

```bash
# Build and start production server
npm run deploy
```

This will build the app and start a Node.js server on port 3000.

## 🌐 Deployment Options

### Static Hosting (Apache/Nginx)
1. Run `npm run build`
2. Upload `dist` folder contents to your web server
3. Configure server to serve `index.html` for all routes

### GitHub Pages
1. Push code to GitHub
2. Enable GitHub Pages in repository settings
3. Set source to `dist` folder

### Netlify/Vercel
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Local Server
```bash
npm run deploy
```

## 🔧 Configuration

### Processing Options

| Option | Description | Default |
|--------|-------------|---------|
| **Scale Factor** | How much to enlarge the image | 2x |
| **Algorithm** | Upscaling method to use | Bicubic |
| **Sharpen** | Apply unsharp masking | Enabled |
| **Denoise** | Remove noise with median filter | Enabled |
| **Enhance Colors** | Improve contrast and brightness | Enabled |

### Available Algorithms

- **Bicubic**: High quality, smooth interpolation (recommended)
- **Bilinear**: Fast, good quality for most images
- **Nearest Neighbor**: Fastest, pixelated but sharp
- **Lanczos**: Highest quality, slower processing

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run serve` - Serve with Vite preview
- `npm run start` - Start production server
- `npm run deploy` - Build and start production server

### Project Structure

```
image-upscaler/
├── components/          # React components
├── services/           # Image processing services
├── utils/              # Utility functions
├── dist/               # Production build (generated)
├── App.tsx             # Main application component
├── index.html          # HTML template
├── vite.config.ts      # Vite configuration
└── package.json        # Dependencies and scripts
```

## 🔒 Security & Privacy

- **100% Offline**: No data leaves your browser
- **No API Keys**: No external services required
- **Client-side Processing**: All image processing happens locally
- **Privacy First**: Your images never leave your device

## 🐛 Troubleshooting

### Common Issues

1. **Images Not Processing**
   - Check browser console for errors
   - Ensure your browser supports Canvas API
   - Try with smaller images first

2. **Build Errors**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check TypeScript errors: `npx tsc --noEmit`

3. **Slow Processing**
   - Large images take longer to process
   - Try different algorithms (Nearest Neighbor is fastest)
   - Reduce scale factor for faster processing

### Performance Tips

- Use smaller images for faster processing
- Choose appropriate algorithms for your needs
- Disable unnecessary enhancements for speed
- Process images in batches if needed

## 📝 Technical Details

### Image Processing Techniques Used

- **Interpolation**: Bicubic, Bilinear, Nearest Neighbor
- **Sharpening**: Unsharp masking with Gaussian blur
- **Denoising**: Median filtering
- **Enhancement**: Contrast and brightness adjustment
- **Canvas API**: For pixel-level manipulation

### Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues and questions:
1. Check the browser console for errors
2. Review the deployment guide in `DEPLOYMENT.md`
3. Check your web server configuration
4. Ensure your browser supports Canvas API

---

**Note**: This application uses traditional image processing algorithms and works completely offline. No external APIs or internet connection required for image processing.
