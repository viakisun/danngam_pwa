@echo off
echo Checking for processes on port 3100...

:: Find process using port 3100
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3100') do (
    echo Killing process %%a on port 3100...
    taskkill /PID %%a /F 2>nul
    if errorlevel 1 (
        echo Process %%a could not be killed or already terminated
    ) else (
        echo Process %%a killed successfully
    )
)

:: Wait a moment for port to be freed
timeout /t 1 /nobreak > nul

echo.
echo Starting development server on port 3100...
echo Access your app at: http://localhost:3100
echo Press Ctrl+C to stop the server
echo.

:: Start the development server
npm run dev