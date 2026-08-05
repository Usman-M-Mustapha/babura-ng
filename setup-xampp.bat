@echo off
REM Complete Setup for XAMPP Deployment
REM Run this in the babura-ng folder

echo.
echo ================================================
echo   BABURA-NG COMPLETE SETUP
echo   XAMPP htdocs Deployment
echo ================================================
echo.

REM Check Node.js
node -v >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js not installed!
    echo Please install from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
echo.

REM Install Backend
echo ================================================
echo   Installing Backend...
echo ================================================
echo.

cd backend
echo Installing dependencies (this may take a few minutes)...
call npm install

if errorlevel 1 (
    echo.
    echo [ERROR] Failed to install backend!
    echo.
    cd ..
    pause
    exit /b 1
)

echo.
echo [OK] Backend dependencies installed!
echo.

cd ..

REM Create .env if it doesn't exist
if not exist backend\.env (
    echo.
    echo Creating .env file...
    copy backend\.env.example backend\.env
    echo [OK] .env created
    echo.
    echo IMPORTANT: Edit backend\.env and add your MongoDB URI!
    echo.
)

echo.
echo ================================================
echo   SETUP COMPLETE!
echo ================================================
echo.
echo.
echo NEXT STEPS:
echo.
echo 1. CONFIGURE MONGODB:
echo    - Edit backend\.env
echo    - Add your MongoDB connection string
echo.
echo 2. START XAMPP:
echo    - Open XAMPP Control Panel
echo    - Click START next to Apache
echo.
echo 3. START BACKEND SERVER:
echo    - Open Command Prompt
echo    - Type: cd backend
echo    - Type: npm run dev
echo    - Keep this window open!
echo.
echo 4. OPEN IN BROWSER:
echo    - Go to: http://localhost/babura-ng
echo.
echo 5. CLICK "LAUNCH APP" BUTTON
echo.
echo.
echo FOLDER LOCATION:
echo This should be in: C:\xampp\htdocs\babura-ng\
echo.
echo API WILL RUN ON: http://localhost:5000/api
echo.
pause
