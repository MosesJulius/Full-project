@REM Quick Start Script for Windows PowerShell
@REM Run this to start both frontend and backend simultaneously

@echo off
echo.
echo ====================================
echo Business Management System Launcher
echo ====================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

REM Check if Java is installed
where java >nul 2>nul
if errorlevel 1 (
    echo ERROR: Java is not installed or not in PATH
    echo Please install Java 17+ from https://www.oracle.com/java/technologies/downloads/
    pause
    exit /b 1
)

echo ✓ Node.js is installed
echo ✓ Java is installed
echo.

REM Print instructions
echo STEP 1: Starting Backend (Spring Boot)
echo   Location: c:\Full project\Business-management
echo   Command: mvn spring-boot:run
echo   Expected: Running on http://localhost:8080
echo.
echo STEP 2: Starting Frontend (React)
echo   Location: c:\Full project\business-management-sysytem
echo   Command: npm start
echo   Expected: Running on http://localhost:3000
echo.
echo NOTE: This will open two terminal windows.
echo Close either terminal to stop that service.
echo.

pause

REM Start backend in new window
echo Starting Backend...
start cmd /k "cd /d \"c:\Full project\Business-management\" && mvn spring-boot:run"

REM Wait a bit for backend to start
timeout /t 5

REM Start frontend in new window
echo Starting Frontend...
start cmd /k "cd /d \"c:\Full project\business-management-sysytem\" && npm start"

echo.
echo ✓ Backend and Frontend starting in separate windows
echo ✓ Wait for both to fully load, then open http://localhost:3000
echo.
pause
