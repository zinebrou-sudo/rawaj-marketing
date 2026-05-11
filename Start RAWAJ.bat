@echo off
title RAWAJ Marketing OS
SET PATH=%PATH%;C:\Program Files\nodejs
cd /d "%~dp0"
echo Starting RAWAJ Marketing OS...
echo.
echo PC:      http://localhost:3000
echo Telephone: http://192.168.100.5:3000
echo.
start "" "http://localhost:3000"
"C:\Program Files\nodejs\npm.cmd" run dev -- -H 0.0.0.0
pause
