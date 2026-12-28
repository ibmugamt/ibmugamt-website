@echo off
cd /d "%~dp0"
echo Starting IBM User Group Amravati — Interactive Stage Presentation...
echo.
echo Controls:
echo   Space / Click   : Play, Pause, or Next Slide
echo   Left / Right    : Previous / Next Slide
echo   Up / Down       : Scrub +1s / -1s
echo   1 - 7           : Jump to Slide 1 - 7
echo   R               : Replay Current Slide
echo   F               : Fullscreen Mode
echo   M               : Mute / Unmute Audio
echo.
npx vite preview --port 4173 --open

