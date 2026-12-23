@echo off
setlocal
title WoW Tracker sync
rem Copies your addon save files from the WoW Forever folder to Documents\WoW Tracker,
rem so the tracker page can read them. It only reads the game folder and never changes it.
rem Nothing is sent over the internet.

rem If your game is in an unusual place, put its folder here, for example: set "WOW=E:\Games\World of Warcraft"
set "WOW="

set "DEST=%USERPROFILE%\Documents\WoW Tracker"
set "SELF=%DEST%\wow-tracker-sync.cmd"
set "STARTUP=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\WoW Tracker sync.cmd"

call :find
if /i "%~1"=="run" goto run

echo.
echo  WoW Tracker sync
echo  ----------------
echo  Copies your addon save files to: %DEST%
echo  It starts with Windows in a small minimized window and checks every 30 seconds.
echo.
if defined SRC echo  Game files found in "%SRC%"
echo.
set "ANSWER="
set /p "ANSWER= Type S to set up or R to remove, then press Enter: "
if /i "%ANSWER%"=="R" goto remove
if /i not "%ANSWER%"=="S" exit /b 0
if not defined SRC goto notfound

if not exist "%DEST%\" mkdir "%DEST%"
if /i not "%~f0"=="%SELF%" copy /y "%~f0" "%SELF%" >nul
if not exist "%SELF%" goto failed
>"%STARTUP%" echo @start /min cmd /c "%SELF%" run
if not exist "%STARTUP%" goto failed
call :sync
start /min cmd /c "%SELF%" run
echo.
<nul set /p "=%DEST%" | clip 2>nul
echo  Done. In the tracker, press Import from game, then Set up auto-refresh.
echo  Paste this path into the Folder box and press Select Folder. It is already copied:
echo.
echo    %DEST%
echo.
echo  The folder looks empty in that window. That is normal.
echo.
pause
exit /b 0

:remove
if exist "%STARTUP%" del "%STARTUP%"
echo.
echo  Removed. The sync window closes by itself within 30 seconds.
echo  You can delete the WoW Tracker folder in your Documents if you like.
echo.
pause
exit /b 0

:notfound
echo  Could not find Syndicator.lua or Mastercraft.lua in the game folder.
echo  Log out of a character once with one of those addons turned on, then try again.
echo  If your game is in an unusual place, open this file in Notepad and fill in the WOW line.
echo.
pause
exit /b 1

:failed
echo.
echo  Setup did not finish. Windows did not allow a file to be written.
echo.
pause
exit /b 1

rem Holding the lock file open keeps a second copy from running at the same time
:run
if not exist "%DEST%\" exit /b 1
(call :loop 9>"%DEST%\sync.lock") 2>nul
exit /b 0

:loop
if not exist "%STARTUP%" exit /b 0
if not defined SRC call :find
if defined SRC call :sync
ping -n 31 127.0.0.1 >nul
goto loop

:sync
for %%F in (Questie Syndicator Mastercraft CraftingAndFarmingForever MasterCrafterForever) do if exist "%SRC%\%%F.lua" xcopy /d /y "%SRC%\%%F.lua" "%DEST%\" >nul
exit /b 0

:find
set "SRC="
if defined WOW call :game "%WOW%"
call :game "%ProgramFiles(x86)%\World of Warcraft"
call :game "%ProgramFiles%\World of Warcraft"
for %%D in (C D E F G) do call :game "%%D:\World of Warcraft"
for %%D in (C D E F G) do call :game "%%D:\Games\World of Warcraft"
exit /b 0

:game
if defined SRC exit /b 0
if not exist "%~1\_forever_\WTF\Account\" exit /b 0
for /f "delims=" %%A in ('dir /b /ad "%~1\_forever_\WTF\Account"') do call :account "%~1\_forever_\WTF\Account\%%A\SavedVariables"
exit /b 0

:account
if defined SRC exit /b 0
if exist "%~1\Syndicator.lua" set "SRC=%~1"
if exist "%~1\Mastercraft.lua" set "SRC=%~1"
exit /b 0
