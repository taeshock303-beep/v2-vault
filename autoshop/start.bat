@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  Starting local HTTP server for CEF interface...
echo  Do not open index.html directly - use this server.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0serve.ps1"
pause
