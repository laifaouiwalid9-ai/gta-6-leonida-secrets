@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Leonida Secrets - keep this window open while you use the app.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
