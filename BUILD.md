# GreenNote Pro - Build & Release Guide

## Windows EXE (Electron)

### Requirements
- Node.js 20+
- npm

### Build locally
```bash
npm install
npm run build:desktop
```

The Windows installer will be generated in the `dist/` directory.

### Run in development
```bash
npm run dev
# In another terminal:
npm run electron
```

## Android APK

### Requirements
- JDK 17
- Android SDK

### Build locally
```bash
chmod +x gradlew
./gradlew assembleRelease
```

The APK will be at `app/build/outputs/apk/release/`.

## Automated Releases

1. Create a version tag: `git tag v1.0.0`
2. Push the tag: `git push origin v1.0.0`
3. GitHub Actions will build both Windows EXE and Android APK
4. Both files will be published to GitHub Releases automatically

You can also trigger the workflow manually from the Actions tab (builds artifacts but does not create a release).

## Note
The release APK is unsigned. For distribution on Google Play, configure signing with a keystore.
