@echo off
setlocal
echo ========================================================
echo   RV UNIVERSITY PORTAL - IMAGE COPY SCRIPT
echo ========================================================
echo.

set "SRC=C:\Users\RUTHICK K\.gemini\antigravity\brain\81fd9e98-d6c3-46b2-be07-d4ee2b6be58c\.user_uploaded"
set "DEST1=%~dp0images"
set "DEST2=%~dp0public\images"

if not exist "%DEST1%" mkdir "%DEST1%"
if not exist "%DEST2%" mkdir "%DEST2%"

echo Copying Slide 1 (RV University Logo)...
copy /Y "%SRC%\media_1789102155933.png" "%DEST1%\rvu-logo.png" >nul
copy /Y "%SRC%\media_1789102155933.png" "%DEST2%\rvu-logo.png" >nul

echo Copying Slide 2 (Academic Quadrangle)...
copy /Y "%SRC%\media_1789102215689.png" "%DEST1%\rvu-campus-quad.png" >nul
copy /Y "%SRC%\media_1789102215689.png" "%DEST2%\rvu-campus-quad.png" >nul

echo Copying Slide 3 (Brigade Foundation Library)...
copy /Y "%SRC%\media_1789102174500.jpg" "%DEST1%\rvu-library.jpg" >nul
copy /Y "%SRC%\media_1789102174500.jpg" "%DEST2%\rvu-library.jpg" >nul

echo Copying Slide 4 (Innovation Atrium & Library Dusk View)...
copy /Y "%SRC%\media_1789102325148.jpg" "%DEST1%\rvu-innovation-atrium.jpg" >nul
copy /Y "%SRC%\media_1789102325148.jpg" "%DEST2%\rvu-innovation-atrium.jpg" >nul

echo Copying Slide 5 (Mysore Campus Master Plan)...
copy /Y "%SRC%\media_1789102198558.png" "%DEST1%\rvu-campus-masterplan.png" >nul
copy /Y "%SRC%\media_1789102198558.png" "%DEST2%\rvu-campus-masterplan.png" >nul

echo.
echo [SUCCESS] All 5 RV University images copied successfully!
echo You can now refresh the website to see the local files.
echo ========================================================
pause
