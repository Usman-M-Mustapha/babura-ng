@echo off
REM Babura-NG Setup Script for Windows
REM This script installs all dependencies and sets up the project

echo.
echo ================================================
echo    Babura-NG Enterprise Management System
echo           Installation ^& Setup Script
echo ================================================
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js is not installed!
    echo Please install Node.js 14+ from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo.
for /f "tokens=*" %%i in ('node -v') do echo Node.js version: %%i
for /f "tokens=*" %%i in ('npm -v') do echo npm version: %%i
echo.

REM Setup Backend
echo.
echo ================================================
echo    Installing Backend Dependencies...
echo ================================================
echo.

cd backend

if not exist .env (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo.
    echo WARNING: Please edit backend/.env and add your MongoDB URI
    echo.
)

echo Installing npm packages...
call npm install

if errorlevel 1 (
    echo.
    echo ERROR: Failed to install backend dependencies
    echo.
    pause
    exit /b 1
)

echo.
echo Backend dependencies installed successfully!
echo.

cd ..

REM Setup Frontend
echo.
echo ================================================
echo    Installing Frontend Dependencies...
echo ================================================
echo.

cd frontend

echo Installing npm packages...
call npm install

if errorlevel 1 (
    echo.
    echo ERROR: Failed to install frontend dependencies
    echo.
    pause
    exit /b 1
)

echo.
echo Frontend dependencies installed successfully!
echo.

cd ..

echo.
echo ================================================
echo         SETUP COMPLETE!
echo ================================================
echo.
echo Next steps:
echo.
echo 1. Configure MongoDB:
echo    - Edit backend\.env
echo    - Add your MongoDB URI
echo      Example: mongodb+srv://user:pass@cluster.mongodb.net/babura-ng
echo.
echo 2. Start Backend (Command Prompt 1):
echo    cd backend
echo    npm run dev
echo.
echo 3. Start Frontend (Command Prompt 2):
echo    cd frontend
echo    npm start
echo.
echo 4. Open your browser:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:5000/api
echo.
echo Documentation:
echo    - README.md: Project overview
echo    - API.md: API documentation
echo    - ARCHITECTURE.md: System architecture
echo    - CONTRIBUTING.md: Development guidelines
echo.
pause