@echo off
setlocal
set "VERSION=8.9"
if defined GRADLE_HOME if exist "%GRADLE_HOME%\bin\gradle.bat" (
  for /f "tokens=2" %%G in ('call "%GRADLE_HOME%\bin\gradle.bat" --version ^| findstr /r /c:"^Gradle [0-9]"') do set "INSTALLED_VERSION=%%G"
  if "%INSTALLED_VERSION%"=="%VERSION%" (
    call "%GRADLE_HOME%\bin\gradle.bat" %*
    exit /b %ERRORLEVEL%
  )
)
if not defined GRADLE_USER_HOME set "GRADLE_USER_HOME=%USERPROFILE%\.gradle"
set "BASE=%GRADLE_USER_HOME%\steady-gains"
set "DIST=%BASE%\gradle-%VERSION%"
if not exist "%DIST%\bin\gradle.bat" (
  if not exist "%BASE%" mkdir "%BASE%"
  echo Gradle %VERSION% is not installed; downloading it from services.gradle.org...
  powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; Invoke-WebRequest 'https://services.gradle.org/distributions/gradle-%VERSION%-bin.zip' -OutFile '%BASE%\gradle-%VERSION%-bin.zip'; Expand-Archive -Force '%BASE%\gradle-%VERSION%-bin.zip' '%BASE%'"
  if errorlevel 1 exit /b %ERRORLEVEL%
)
call "%DIST%\bin\gradle.bat" %*
exit /b %ERRORLEVEL%
