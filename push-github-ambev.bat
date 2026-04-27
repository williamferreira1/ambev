@echo off
chcp 65001 >nul
cd /d "%~dp0"

where git >nul 2>nul
if errorlevel 1 (
  echo Git nao encontrado no PATH. Instale: https://git-scm.com/download/win
  pause
  exit /b 1
)

if not exist ".git" (
  echo Inicializando repositorio Git...
  git init
)

git remote get-url origin >nul 2>nul
if errorlevel 1 (
  git remote add origin https://github.com/williamferreira1/ambev.git
) else (
  git remote set-url origin https://github.com/williamferreira1/ambev.git
)

git add -A
git status -s

git diff --cached --quiet
if errorlevel 1 (
  git commit -m "Projeto Cypress: testes WEB e API ServeRest"
) else (
  echo Nada novo para commitar.
)

git branch -M main 2>nul

echo.
echo Enviando para https://github.com/williamferreira1/ambev.git branch main...
git push -u origin main
if errorlevel 1 (
  echo.
  echo Falha no push. Autentique: GitHub Desktop, gh auth login, ou SSH/PAT.
  pause
  exit /b 1
)

echo Concluido.
pause
