@echo off
echo === SOLO LEVELING Android APK Builder (Windows) ===
call npm install
call npm install @capacitor/core @capacitor/cli @capacitor/android
call npm run build

if not exist android (
  call npx cap add android
)
call npx cap sync android

echo Copying app icon assets...
mkdir android\app\src\main\res\mipmap-xxxhdpi 2>nul
mkdir android\app\src\main\res\mipmap-xxhdpi 2>nul
mkdir android\app\src\main\res\mipmap-xhdpi 2>nul
mkdir android\app\src\main\res\mipmap-hdpi 2>nul
mkdir android\app\src\main\res\mipmap-mdpi 2>nul
copy /Y public\pwa-512x512.png android\app\src\main\res\mipmap-xxxhdpi\ic_launcher.png
copy /Y public\pwa-192x192.png android\app\src\main\res\mipmap-xxhdpi\ic_launcher.png
copy /Y public\pwa-192x192.png android\app\src\main\res\mipmap-xhdpi\ic_launcher.png
copy /Y public\pwa-192x192.png android\app\src\main\res\mipmap-hdpi\ic_launcher.png
copy /Y public\pwa-192x192.png android\app\src\main\res\mipmap-mdpi\ic_launcher.png

echo Building APK with Gradle...
cd android
call gradlew.bat assembleDebug
echo.
echo DONE! Your shareable APK is ready at:
echo android\app\build\outputs\apk\debug\app-debug.apk
pause
