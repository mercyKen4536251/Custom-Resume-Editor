@echo off
chcp 65001 >nul
echo ========================================
echo Resume Editor - Installation Script
echo ========================================
echo.

echo [1/5] Checking Node.js...
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found. Please install Node.js first.
    echo Download: https://nodejs.org/
    pause
    exit /b 1
)
node -v
echo.

echo [2/5] Cleaning old files...
if exist node_modules rmdir /s /q node_modules
if exist .nuxt rmdir /s /q .nuxt
if exist package-lock.json del package-lock.json
if exist data rmdir /s /q data
echo Clean completed.
echo.

echo [3/5] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies.
    pause
    exit /b 1
)
echo.

echo [4/5] Generating Prisma Client...
call npx prisma generate --schema=server/prisma/schema.prisma
if %errorlevel% neq 0 (
    echo ERROR: Failed to generate Prisma Client.
    pause
    exit /b 1
)
echo.

echo [5/5] Initializing database...
mkdir data 2>nul
call npx prisma migrate dev --name init --schema=server/prisma/schema.prisma
if %errorlevel% neq 0 (
    echo ERROR: Failed to initialize database.
    pause
    exit /b 1
)
echo.

echo ========================================
echo Installation completed successfully!
echo.
echo Next step: Run "start.bat" to launch the app
echo Or run: npm run dev
echo ========================================
pause
