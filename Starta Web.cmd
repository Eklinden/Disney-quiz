@echo off
cd /d "%~dp0"
set "PATH=%PATH%;%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
node node_modules\expo\bin\cli start --web
pause
