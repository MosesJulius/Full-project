# Quick Start Script for Windows PowerShell
# Run this to start both frontend and backend simultaneously

Write-Host ""
Write-Host "===================================="
Write-Host "Business Management System Launcher"
Write-Host "====================================" -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
$nodeCheck = node --version 2>$null
if ($null -eq $nodeCheck) {
    Write-Host "ERROR: Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org"
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if Java is installed
$javaCheck = java -version 2>$null
if ($null -eq $javaCheck) {
    Write-Host "ERROR: Java is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Java 17+ from https://www.oracle.com/java/technologies/downloads/"
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if Maven is installed
$mvnCheck = mvn --version 2>$null
if ($null -eq $mvnCheck) {
    Write-Host "ERROR: Maven is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Maven from https://maven.apache.org/download.cgi"
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✓ Node.js is installed: $nodeCheck" -ForegroundColor Green
Write-Host "✓ Java is installed" -ForegroundColor Green
Write-Host "✓ Maven is installed" -ForegroundColor Green
Write-Host ""

# Print instructions
Write-Host "STEP 1: Starting Backend (Spring Boot)" -ForegroundColor Cyan
Write-Host "   Location: c:\Full project\Business-management"
Write-Host "   Command: mvn spring-boot:run"
Write-Host "   Expected: Running on http://localhost:8080"
Write-Host ""

Write-Host "STEP 2: Starting Frontend (React)" -ForegroundColor Cyan
Write-Host "   Location: c:\Full project\business-management-sysytem"
Write-Host "   Command: npm start"
Write-Host "   Expected: Running on http://localhost:3000"
Write-Host ""

Write-Host "NOTE: This will open two terminal windows." -ForegroundColor Yellow
Write-Host "Close either terminal to stop that service."
Write-Host ""

Read-Host "Press Enter to continue"

# Start backend in new PowerShell window
Write-Host "Starting Backend..." -ForegroundColor Green
Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd 'c:\Full project\Business-management'; mvn spring-boot:run"

# Wait a bit for backend to start
Write-Host "Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start frontend in new PowerShell window
Write-Host "Starting Frontend..." -ForegroundColor Green
Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd 'c:\Full project\business-management-sysytem'; npm start"

Write-Host ""
Write-Host "✓ Backend and Frontend starting in separate windows" -ForegroundColor Green
Write-Host "✓ Wait for both to fully load, then open http://localhost:3000" -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to exit (services will continue running)"
