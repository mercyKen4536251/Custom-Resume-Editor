@echo off
chcp 65001 >nul
echo ========================================
echo Resume Editor - Reset Database
echo ========================================
echo.
echo WARNING: This will delete all your resume data!
echo.
set /p confirm="Are you sure? (y/n): "
if /i not "%confirm%"=="y" (
    echo Cancelled.
    pause
    exit /b 0
)
echo.

echo Resetting database...
if exist data rmdir /s /q data
mkdir data
call npx prisma migrate reset --schema=server/prisma/schema.prisma --force
echo.
echo Database reset completed!
pause
