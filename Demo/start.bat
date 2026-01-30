@echo off
chcp 65001 >nul
echo ========================================
echo Resume Editor - Starting...
echo ========================================
echo.
echo Development server will start at:
echo http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.
call npm run dev
