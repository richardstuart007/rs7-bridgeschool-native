# PLAN_update-expo-58-1-4 — rs7-bridgeschool-native

## Title
update expo to 58.1.4

## Plan
- [x] Check which packages need updating (ask first, then Claude runs):
  npx expo install --check
- [x] Update expo and the matching packages (ask first, then Claude runs):
  npx expo install --fix
- [x] npx tsc --noEmit passes
- [x] New development build (ask first; user installs it on the phone):
  npm run build:android:dev
- [ ] User tests on the phone: video list, download + play, saved video replay + Remove, no update banner/error
- [x] Remove the "Expo SDK patch update" item from .claude/CLAUDE.md Outstanding items

## Changes
### package.json / package-lock.json
- npx expo install --check listed 10 packages (exit 1 = updates found).
- npx expo install --fix: expo ~58.0.17 -> ~58.1.4, @expo/ui ~58.0.22 -> ~58.2.0, expo-router ~58.0.25 -> ~58.1.1,
  expo-web-browser ~58.0.6 -> ~58.1.0, react/react-dom 19.3.1 -> 19.3.0 (Expo's expected version),
  react-native 0.88.0 -> 0.88.2, react-native-safe-area-context ~5.10.1 -> ~5.11.1,
  react-native-screens ~4.30.0 -> ~4.31.0, react-native-worklets 0.13.0 -> 0.13.3. Lockfile regenerated
  (570 packages). npm still reports 3 moderate vulnerabilities. Re-check: "Dependencies are up to date".
### app.json
- expo install --fix added "expo-web-browser" to plugins (unplanned; the package is not used in src/) — user decided to keep it (2026-12-17); unused template packages to be cleared together later.
### checks
- npx tsc --noEmit passed.
- npm run build:android:dev -- --non-interactive: build 052ebfd1-29ac-477d-bed7-98142cbfcfab finished OK, reused the project's keystore (Build Credentials GebAC2zlBS).
### .claude/CLAUDE.md
- Added outstanding item: clear out unused template packages together (incl. expo-web-browser plugin line).
- Removed the "Expo SDK patch update" outstanding item (done by this plan).
### #commit
- npx tsc --noEmit gate; build skipped (no build script); package.json 1.0.4 -> 1.0.5.
- Phone test step left unchecked: #commit was sent before the result was reported.

## Testing
- [ ] Install the new dev build (052ebfd1) on the phone over the existing rs7 Bridge School (Update)
- [ ] With npm run start running, the video list shows "rs7 Bridge School Videos" and footer "rs7 Bridge School v1.0.0"
- [ ] An unsaved video downloads with the progress bar and plays
- [ ] A saved video replays from the phone, and Remove deletes it
- [ ] No update banner and no error
