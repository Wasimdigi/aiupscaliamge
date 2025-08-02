# Image Upscaler - Deployment Guide

This guide will help you deploy the Image Upscaler on your own website.

## Prerequisites

1. **Node.js** (version 18 or higher)
2. **Modern web browser** with Canvas API support
3. **Web server** (Apache, Nginx, or any static file server)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Development Mode

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 3. Production Build

```bash
npm run build
```

This creates a `dist` folder with all the production files.

### 4. Preview Production Build

```bash
npm run preview
```

## Deployment Options

### Option 1: Static File Hosting (Recommended)

1. Run `npm run build`
2. Upload the contents of the `dist` folder to your web server
3. Configure your web server to serve `index.html` for all routes

#### Apache Configuration (.htaccess)
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

#### Nginx Configuration
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Option 2: Using a Node.js Server

1. Install a simple static server:
```bash
npm install -g serve
```

2. Serve the built files:
```bash
serve -s dist -l 3000
```

### Option 3: GitHub Pages

1. Push your code to GitHub
2. Enable GitHub Pages in repository settings
3. Set the source to the `dist` folder
4. Update the base path in `vite.config.ts` to your repository name

### Option 4: Netlify/Vercel

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

## Security Considerations

1. **Client-side Processing**: All image processing happens in the browser
2. **No External Dependencies**: No API calls or external services
3. **Privacy First**: Images never leave the user's device
4. **File Size Limits**: Set appropriate limits for image uploads

## Troubleshooting

### Common Issues

1. **Images Not Processing**
   - Check browser console for errors
   - Ensure your browser supports Canvas API
   - Try with smaller images first

2. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check TypeScript errors: `npx tsc --noEmit`

3. **Slow Processing**
   - Large images take longer to process
   - Try different algorithms (Nearest Neighbor is fastest)
   - Reduce scale factor for faster processing

### Performance Optimization

1. **Image Compression**: Consider compressing images before upload
2. **Algorithm Selection**: Choose appropriate algorithms for your use case
3. **Browser Optimization**: Use modern browsers for better performance

## Support

If you encounter issues:
1. Check the browser console for errors
2. Ensure all dependencies are installed correctly
3. Check your web server configuration
4. Verify browser compatibility

## License

This project uses traditional image processing algorithms and is completely self-contained. 