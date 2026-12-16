@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" py -3 -m venv .venv
if errorlevel 1 goto failed
.venv\Scripts\python.exe -m pip install -r requirements-local.txt
if errorlevel 1 goto failed
set "EVENT_LIVE=0"
set "EVENT_STORE=local"
set "EVENT_HOST=127.0.0.1"
set "EVENT_PORT=8765"
set "EVENT_URL="
echo http://127.0.0.1:8765/admin
.venv\Scripts\python.exe app.py
:failed
pause
