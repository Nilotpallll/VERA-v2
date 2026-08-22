@echo off
title VERA — Python Localhost Server
cd /d "%~dp0"

echo Launching VERA Standalone on http://localhost:8000 ...
start "" "http://localhost:8000/standalone.html"
python -m http.server 8000

pause
