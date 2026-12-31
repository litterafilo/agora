@echo off
cd /d "%~dp0"

powershell -NoProfile -Command "try { $r = Invoke-WebRequest -Uri 'http://localhost:5173/' -UseBasicParsing -TimeoutSec 1; exit 0 } catch { exit 1 }"
if %errorlevel% neq 0 (
  start "Agora Servidor" /min cmd /c "npm run dev"
  timeout /t 3 /nobreak >nul
)

start "" "http://localhost:5173/"
