@echo off
cd /d "%~dp0"
set "PATH=%PATH%;%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
set "EAS_NO_VCS=1"
set "CLI=%USERPROFILE%\.cache\Disneymagi-tools\node_modules\eas-cli\bin\run"
node "%CLI%" build --platform android --profile preview
pause
