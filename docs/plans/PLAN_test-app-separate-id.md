# PLAN_test-app-separate-id — rs7-bridgeschool-native

## Title
Test app with its own ID

## Plan

Why (user, 2026-12-22): the GitHub-Test APK installs over the live "rs7 Bridge School" app,
because it has the same package. The test app should install alongside it, as rs7-bridgequiz-native's does.

Mirror rs7-bridgequiz-native exactly (its app.config.ts, eas.json `test` profile, workflow
profiles preview | test, TEST_BUILD in constants.ts) — names changed only:

| rs7-bridgequiz-native | rs7-bridgeschool-native (test build) |
|---|---|
| rs7 Bridge Quiz (test) | rs7 Bridge School (test) |
| com.richardstuart007.rs7bridgequiznative.test | com.richardstuart007.rs7bridgeschoolnative.test |
| rs7bridgequiznative-test | rs7bridgeschoolnative-test |

Agreed (user, 2026-12-22): "it should work the same as quiz — if I change one I will change
the other project". So the two projects stay parallel.
- A. Workflow profile choices: [preview, test], default preview (as bridgequiz). development
     leaves the GitHub button; npm run build:android:dev still makes a development build.
- B. Saved folder: the test app uses rs7BridgeSchool-test (Android treats it as a separate app,
     so it can't see or remove the live app's files).
- C. In-app markers, as bridgequiz: title "rs7 Bridge School (test)", dark red top bar
     (APP_BAR_TEST_COLOR '#8B1E1E', bridgequiz's value; white title text), no update banner /
     release check. As in bridgequiz, TEST_BUILD is also true when running from the PC (__DEV__),
     so the dev build shows the test markers and saves into rs7BridgeSchool-test.
- D. Signing key: bridgequiz made its test key with a first build on Expo's servers
     (npm run build:android:test). The shared 15 Expo builds this month are used up
     (bridgeschool 4 + bridgequiz 11, checked 2026-12-22), so the key is made with
     eas credentials instead (no build). After that the GitHub build uses the key.

Steps:
- [x] 1. app.config.ts (new, copied from bridgequiz) — app.json unchanged; when
      EXPO_PUBLIC_DISTRIBUTION is 'test' the name, scheme and android.package take the test values
- [x] 2. eas.json — add a `test` profile (autoIncrement, internal, apk,
      env EXPO_PUBLIC_DISTRIBUTION 'test'); keep `development` and `preview`
- [x] 3. package.json — script "build:android:test" (as bridgequiz)
- [x] 4. .github/workflows/android-build.yml — profile options [preview, test]; notes +
      CHANGE HISTORY
- [x] 5. src/constants.ts — TEST_BUILD, APP_BAR_TEST_COLOR; SAVED_FOLDER is rs7BridgeSchool-test
      in the test build
- [x] 6. src/app/_layout.tsx — test build: title "rs7 Bridge School (test)", red header
- [x] 7. src/app/index.tsx — no release check / update banner in the test build
- [x] 8. npx tsc --noEmit
- [ ] 9. After #commit, user runs once (profile test → check the package ends in .test →
      Keystore: Manage everything… / Set up a new keystore → Generate a new Android Keystore: yes):
      npx eas-cli@latest credentials --platform android
- [ ] 10. Then GitHub → Actions → Android build → Run workflow, purpose test, profile test;
      install from the test link alongside the live app

## Changes
### app.config.ts (new)
- Copied from rs7-bridgequiz-native, names changed: in the test build (EXPO_PUBLIC_DISTRIBUTION
  'test') name "rs7 Bridge School (test)", scheme rs7bridgeschoolnative-test, package
  com.richardstuart007.rs7bridgeschoolnative.test; otherwise app.json unchanged

### eas.json
- New `test` profile: autoIncrement, internal, apk, env EXPO_PUBLIC_DISTRIBUTION 'test'

### package.json
- Script build:android:test (Expo's servers, profile test). Used once to create the test key

### .github/workflows/android-build.yml
- Profile choices preview | test (was preview | development); header notes + CHANGE HISTORY

### src/constants.ts
- TEST_BUILD (`__DEV__ || EXPO_PUBLIC_DISTRIBUTION === 'test'`), APP_BAR_TEST_COLOR '#8B1E1E';
  SAVED_FOLDER is rs7BridgeSchool-test in the test build

### src/app/_layout.tsx
- Test build: home title "rs7 Bridge School (test)", dark red header with white text
  (APP_NAME, STACK_SCREEN_OPTIONS); real app unchanged

### src/app/index.tsx
- No release check / update banner when TEST_BUILD

npx tsc --noEmit: passed.

## Testing
- [ ] After #commit, run once on the PC (profile test, package ends in .test, generate a new
      Android Keystore: yes):
      npx eas-cli@latest credentials --platform android
- [ ] GitHub → Actions → Android build → Run workflow: purpose test, profile test → it succeeds
- [ ] Install from the test link: the phone shows two apps, "rs7 Bridge School" and
      "rs7 Bridge School (test)"; the live app is still there with its saved videos
- [ ] Test app: dark red header titled "rs7 Bridge School (test)", no update banner
- [ ] Test app: Download a video → saved into Pictures/rs7BridgeSchool-test; Play and Remove work
- [ ] Live app (v1.0.1) unchanged: normal header, its own saved videos in Pictures/rs7BridgeSchool
- [ ] Release later (npm run release:android) still builds the real app (profile preview)
