@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || goto missing
where git >nul 2>&1 || goto missing
where npm.cmd >nul 2>&1 || goto missing
node publish.mjs %*
set "result=%errorlevel%"
if "%~1"=="" pause
exit /b %result%
:missing
echo Install Node.js 24 LTS, npm and Git for Windows.
pause
exit /b 1