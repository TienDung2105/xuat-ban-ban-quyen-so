@echo off
setlocal
title Chatbot Gemini - Xuat ban va Ban quyen so
cd /d "%~dp0backend" || goto failed
set "runtime=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not exist "%runtime%" set "runtime=node.exe"
"%runtime%" start.mjs
if errorlevel 1 goto failed
exit /b 0
:failed
echo.
echo Khong the khoi dong. Hay xem thong bao ben tren. Khong chia se khoa API.
pause
exit /b 1
