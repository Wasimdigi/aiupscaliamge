@echo off
echo Building Image Upscaler for production...
echo.
echo This creates a completely offline image processing application.
echo.
npm run build
echo.
echo Build complete! Files are in the 'dist' folder.
echo You can now upload the contents of 'dist' to your web server.
echo No external APIs or internet connection required!
pause 