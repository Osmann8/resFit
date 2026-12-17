@echo off
setlocal
cd /d "%~dp0" || exit /b 1
if not exist "index.html" (
  echo ZIP dosyasini once bir klasore cikartin.
  pause
  exit /b 1
)
where git >nul 2>&1
if errorlevel 1 goto site
if not exist ".git" (
  git init -b main || goto problem
  git add -- .gitattributes .gitignore README.md Baslat.cmd index.html assets css js tests || goto problem
)
git status --short --branch || goto problem
:site
start "" "%~dp0index.html"
exit /b 0
:problem
echo Git durumu kontrol edilemedi. Yerel site acilacak.
pause
goto site
