@echo off
title VERA — Fraud & Impersonation Defense System
cd /d "%~dp0"

echo ===================================================
echo   VERA — AI Early-Warning System (Hackathon Demo)
echo   "Before You Invest, Let VERA Test."
echo ===================================================
echo.

if not exist "node_modules" (
    echo [1/2] Installing dependencies (React, Vite, Tailwind)...
    call npm install
) else (
    echo [1/2] Dependencies already installed.
)

echo.
echo [2/2] Launching Vite Localhost Dev Server on http://localhost:5173 ...
echo.

start "" "http://localhost:5173"
call npm run dev

pause
