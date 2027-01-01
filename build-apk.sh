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

echo "Copying SOLO LEVELING app icons & splash screen..."
RES="android/app/src/main/res"
rm -f "$RES/drawable/ic_launcher_background.xml"
rm -f "$RES/drawable-v24/ic_launcher_foreground.xml"

for dpi in mipmap-mdpi mipmap-hdpi mipmap-xhdpi mipmap-xxhdpi mipmap-xxxhdpi; do
  mkdir -p "$RES/$dpi"
  cp "android-assets/$dpi/ic_launcher.png" "$RES/$dpi/ic_launcher.png"
  cp "android-assets/$dpi/ic_launcher_round.png" "$RES/$dpi/ic_launcher_round.png"
  cp "android-assets/$dpi/ic_launcher_foreground.png" "$RES/$dpi/ic_launcher_foreground.png"
done

mkdir -p "$RES/mipmap-anydpi-v26"
cat > "$RES/mipmap-anydpi-v26/ic_launcher.xml" <<'XMLEOF'
<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>
XMLEOF
cp "$RES/mipmap-anydpi-v26/ic_launcher.xml" "$RES/mipmap-anydpi-v26/ic_launcher_round.xml"

mkdir -p "$RES/values"
cat > "$RES/values/ic_launcher_background.xml" <<'XMLEOF'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#050811</color>
</resources>
XMLEOF

for sp in $(find "$RES" -name "splash.png"); do
  case "$sp" in
    *land*) cp android-assets/splash-land.png "$sp" ;;
    *port*) cp android-assets/splash-port.png "$sp" ;;
    *) cp android-assets/splash-square.png "$sp" ;;
  esac
done
mkdir -p "$RES/drawable"
cp android-assets/splash-port.png "$RES/drawable/splash.png"

echo "Building APK with Gradle..."
cd android
./gradlew assembleDebug
echo ""
echo "DONE! Your shareable APK is ready at:"
echo "android/app/build/outputs/apk/debug/app-debug.apk"
