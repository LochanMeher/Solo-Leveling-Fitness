#!/usr/bin/env bash
set -e

echo "=== SOLO LEVELING Android APK Builder ==="
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build

if [ ! -d "android" ]; then
  npx cap add android
fi
npx cap sync android

echo "Copying app icon assets..."
for dpi in mipmap-mdpi mipmap-hdpi mipmap-xhdpi mipmap-xxhdpi mipmap-xxxhdpi; do
  mkdir -p "android/app/src/main/res/$dpi"
done
cp public/pwa-512x512.png android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png || true
cp public/pwa-192x192.png android/app/src/main/res/mipmap-xxhdpi/ic_launcher.png || true
cp public/pwa-192x192.png android/app/src/main/res/mipmap-xhdpi/ic_launcher.png || true
cp public/pwa-192x192.png android/app/src/main/res/mipmap-hdpi/ic_launcher.png || true
cp public/pwa-192x192.png android/app/src/main/res/mipmap-mdpi/ic_launcher.png || true

echo "Building APK with Gradle..."
cd android
./gradlew assembleDebug
echo ""
echo "DONE! Your shareable APK is ready at:"
echo "android/app/build/outputs/apk/debug/app-debug.apk"
