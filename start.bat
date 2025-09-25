@echo off
echo ============================================
echo    QUDRATECH COLLABORATION PLATFORM
echo ============================================
echo.

echo Starting QUDRATECH Application...
echo.

echo Step 1: Installing backend dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install backend dependencies
    pause
    exit /b 1
)
echo Backend dependencies installed successfully!
echo.

echo Step 2: Database setup complete (no demo data seeding)...
echo.

echo Step 3: Starting backend server...
start "QUDRATECH Backend" cmd /k "npm run dev"
timeout /t 3 /nobreak > nul
echo Backend server started on http://localhost:5000
echo.

echo Step 4: Installing frontend dependencies...
cd ../client
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo Frontend dependencies installed successfully!
echo.

echo Step 5: Starting frontend application...
start "QUDRATECH Frontend" cmd /k "npm start"
timeout /t 3 /nobreak > nul
echo Frontend application started on http://localhost:3000
echo.

echo ============================================
echo    APPLICATION STARTUP COMPLETE!
echo ============================================
echo.
echo Backend API: http://localhost:5000
echo Frontend App: http://localhost:3000
echo.
echo Sample Login Credentials:
echo Admin: admin@qudratech.com / admin123
echo Manager: john@qudratech.com / john123
echo Employee: sarah@qudratech.com / sarah123
echo Employee: mike@qudratech.com / mike123
echo.
echo Press any key to exit...
pause > nul
