@chcp 65001 >nul
@echo off
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install_scenejump.ps1" -Uninstall
echo.
pause
