@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0" || exit /b 1
set "KIT=%USERPROFILE%\Documents\Codex\DuoStudio\GitHub"
set "PATH=%KIT%\git\cmd;%KIT%\bin;%ProgramFiles%\nodejs;%PATH%"
if not exist ".git\config" goto :missing
if not exist "%KIT%\git\cmd\git.exe" goto :missing
if not exist "%KIT%\bin\gh.exe" goto :missing
where node.exe >nul 2>&1 || goto :missing
set "GH_CONFIG_DIR=%KIT%\profile"
if exist "%GH_CONFIG_DIR%\auth.dpapi" goto :linked
gh auth status --hostname github.com >nul 2>&1
if errorlevel 1 gh auth login --hostname github.com --git-protocol https --web --skip-ssh-key
if errorlevel 1 goto :error
:linked
node tools\sync.cjs setup
if errorlevel 1 goto :error
echo [OK] 완료했습니다.
set "RC=0"
goto :end
:missing
echo [오류] Git 저장소 또는 도구 경로를 확인하세요. README.md를 참고하세요.
:error
echo [실패] 위 오류를 확인하세요. 자동 강제 덮어쓰기는 하지 않습니다.
set "RC=1"
:end
if not defined DUO_NO_PAUSE pause
exit /b %RC%
