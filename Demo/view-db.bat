@echo off
chcp 65001 >nul
echo ========================================
echo Resume Editor - Database Viewer
echo ========================================
echo.
echo Opening Prisma Studio...
echo This will open in your browser.
echo.
echo Press Ctrl+C to close Prisma Studio
echo ========================================
echo.
call npx prisma studio --schema=server/prisma/schema.prisma
