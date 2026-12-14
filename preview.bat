@echo off
cd /d "%~dp0site"
if not exist node_modules\.bin\astro.cmd call npm.cmd ci
call npm.cmd run build && call npm.cmd run preview -- --open
pause