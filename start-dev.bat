@echo off
REM Start both backend and frontend in development mode

echo.
echo ================================================
echo    Babura-NG Development Server
echo ================================================
echo.

echo Starting Backend and Frontend servers...
echo.

echo This will open two new windows:
echo 1. Backend server on http://localhost:5000
echo 2. Frontend server on http://localhost:3000
echo.

REM Start Backend in new window
echo Starting Backend Server...
start cmd /k "cd backend && npm run dev"

REM Wait a bit for backend to start
timeout /t 3 /nobreak

REM Start Frontend in new window
echo Starting Frontend Server...
start cmd /k "cd frontend && npm start"

echo.
echo Both servers are starting...
echo.
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000/api
echo.
echo Close the windows to stop the servers.
echo.
pause