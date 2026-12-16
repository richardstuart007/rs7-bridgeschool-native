# rs7 Bridge School

An Android app for watching bridge teaching videos. It shows a list of videos; tap one to
download it to the phone and play it. Downloaded videos stay on the phone (in
`Pictures/rs7BridgeSchool`), play without a connection, and can be removed to free space.

Built with Expo / React Native (TypeScript). Read-only: no login, no database.

## Install on Android

Download the latest APK and open it on the phone:

https://github.com/richardstuart007/rs7-bridgeschool-native/releases/latest/download/rs7BridgeSchool.apk

Android will warn that the app comes from outside the Play Store; allow the install. When a newer
version is released, the app shows a "New version available" banner.

## Development

```powershell
npm install --legacy-peer-deps
npm run start
```

`npm run start` serves the code to the rs7 Bridge School development build on the phone (same
Wi-Fi). Build that development build once with:

```powershell
npm run build:android:dev
```

Checks: `npx tsc --noEmit` and Prettier. There is no build script and no ESLint.

## Release

1. Bump `expo.version` in `app.json`.
2. Commit and push.
3. Run:

   ```powershell
   npm run release:android
   ```

The script builds the APK on EAS and publishes it as the latest GitHub release, attached as
`rs7BridgeSchool.apk`, so the download link above always gives the newest version.
