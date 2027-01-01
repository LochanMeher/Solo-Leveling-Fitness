# SOLO LEVELING — Mobile App & APK Build Guide

This package contains the **complete, free, subscription-free SOLO LEVELING source code**, your uploaded logo, wordmark banner, transition audio, PWA configuration, and Capacitor Android APK build files. All data is stored privately on-device using `localStorage` with JSON backup & program sharing.

---

## Option 1 — Instant Mobile Install (Recommended — Full App + Gmail Sync Ready Immediately)
1. Open the hosted app link on Android Chrome or iOS Safari.
2. Tap **Install App** inside **Settings** (or browser menu **Add to Home Screen**).
3. It runs full-screen & offline with your exact SOLO LEVELING icon, transition sounds, **Gmail cloud login**, daily 12:00 AM auto-backup, and the **Admin Portal** with zero extra setup.

---

## Option 2 — Build a Standalone `.apk` on GitHub Actions
1. Create a free GitHub account and upload this unzipped folder to a new repository.
2. Go to the **Actions** tab → select **Build SOLO LEVELING Android APK** → click **Run workflow**.
3. Wait ~3 minutes, then download **`SOLO-LEVELING-APK`** and extract **`app-debug.apk`** to install/share on any Android phone.

### Enable Native In-App Gmail Sign-In Inside the `.apk` (One-Time Setup)
By default, Android WebViews block browser-popup Gmail sign-in. To use the real **native Android Google Account picker** right inside the APK:
1. Open the **Firebase Console** for project **`commanding-canyon-d3zd3`**.
2. Click **Add app → Android** with package name **`com.sololeveling.workout`**.
3. Copy the **`SHA1:`** fingerprint printed in the GitHub Actions log step **Print APK SHA-1 fingerprint** and paste it into the Android app's **SHA certificate fingerprints** field in Firebase Console.
   *(Tip: To keep the same SHA-1 across future GitHub rebuilds, base64-encode a local `~/.android/debug.keystore` and save it as a GitHub repo secret named `ANDROID_KEYSTORE_BASE64`.)*
4. Download **`google-services.json`** from Firebase Console, upload it to the **root folder** of your GitHub repo (next to `package.json`), and re-run **Build SOLO LEVELING Android APK**. The workflow automatically installs `@capacitor-firebase/authentication`, copies `google-services.json`, and turns on native in-app Gmail sign-in!

---

## Option 3 — Build `.apk` Locally on Your Computer
Requires **Node.js 22+** and **Android Studio** (with Java 21 + Android SDK).

- **Windows**: Double-click `build-apk.bat`
- **macOS / Linux**: Run `chmod +x build-apk.sh && ./build-apk.sh`

Your compiled installable APK will be saved to:
```
android/app/build/outputs/apk/debug/app-debug.apk
```
Share that `.apk` file with friends via WhatsApp, Telegram, or Google Drive so they can install it directly on Android (allow "Install from unknown sources" if prompted).
