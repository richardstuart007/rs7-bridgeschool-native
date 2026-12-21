# PLAN_github-actions-android-build — rs7-bridgeschool-native

## Title
GitHub Actions Android build

## Plan

Why (2026-12-22): Expo's free plan gives 15 Android builds a month per account (shared with
rs7-bridgequiz-native); December's 15 are used up until 1 Jan 2027. A build run with
`eas build --local` on a GitHub-hosted Linux runner doesn't count against that allowance, and
GitHub Actions is free for this public repo. It uses the signing key stored on Expo, so APKs
install over existing versions.

Decisions:
- A. Agreed 2026-12-22: manual "Run workflow" button only (workflow_dispatch) with a profile
  choice (preview / development); no automatic trigger on tags.
- B. Agreed 2026-12-22: fixed test link — a rolling GitHub pre-release (tag and asset name to be
  confirmed in step 3, e.g. tag `test`, asset `rs7BridgeSchool-test.apk`), replaced on each test
  build, never marked "latest" (so the dashboard link is unaffected).
- Time limits agreed 2026-12-22: workflow timeout 60 minutes; release script looks for the new
  run every 5 s, up to 12 times (1 minute).
- C. Agreed 2026-12-22: releases are built on GitHub. The workflow does the real release (GitHub
  release v<version> with `rs7BridgeSchool.apk`, marked Latest); `npm run release:android` keeps
  its checks and triggers + waits for the workflow instead of building on Expo's servers. Expo's
  servers stay available for test builds (npm run build:android / build:android:dev) within the
  shared 15/month.

Steps:
- [x] 1. Verify first: Expo's docs for `eas build --local` on GitHub Actions (runner needs Node,
      Java 17, Android SDK — ubuntu-latest has them), EXPO_TOKEN auth, remote credentials and
      remote versionCode (appVersionSource "remote", preview autoIncrement) work in local mode
- [x] 2. User creates an Expo access token (expo.dev → Account settings → Access tokens) and adds
      it to the repo as the secret EXPO_TOKEN (GitHub → Settings → Secrets → Actions). Claude never
      sees or handles the token.
- [x] 3. .github/workflows/android-build.yml — checkout, setup Node + Java 17, npm ci,
      expo/expo-github-action (eas-cli, EXPO_TOKEN), `eas build --local --platform android
      --profile <input> --non-interactive --output rs7BridgeSchool.apk`, then publish per
      decisions B / C
- [x] 4. scripts/releaseAndroid.mjs keeps its checks (gh login, clean +
      pushed tree, new tag) but triggers the workflow (gh workflow run) and waits (gh run watch)
      instead of building on EAS; the fixed-link check stays
- [x] 5. .claude/CLAUDE.md Android release routine updated (how to build/test/release via GitHub)
- [x] 6. #commit (the workflow only exists on GitHub once pushed)
- [ ] 7. User starts a preview build from GitHub (Actions → Android build → Run workflow) or
      Claude runs it with the user's yes:
      gh workflow run android-build.yml -f profile=preview
      APK installs on the phone and the testing checklist from PLAN_pdfs-and-author-groups passes
- [ ] 8. Later, outside this project: rs7-bridgequiz-native can copy the workflow in its own session

## Changes
### Step 1 — verification (Expo docs)
- Confirmed: local builds supported on Linux (and macOS; not Windows); auth by EXPO_TOKEN; managed
  (remote) credentials are downloaded from Expo; `--output` sets the APK path; Expo's billing FAQ
  suggests "run builds locally" once the quota is used
- Not documented: whether a local build reads/increments the remote versionCode — check the first
  GitHub build's log (Testing)

### Step 2 — Expo token
- User created the Expo access token and added it as the repo secret EXPO_TOKEN (2026-12-22)

### .github/workflows/android-build.yml (new)
- Manual workflow_dispatch only; inputs purpose (test | release) and profile (preview |
  development); a release must be preview; timeout 60 min; one build at a time
- Steps: checkout, read app.json version (jq), refuse an existing release tag, Node 24 (npm
  cache), Java 17 (temurin), expo/expo-github-action@v8 (eas latest, npm, EXPO_TOKEN), npm ci,
  `eas build --local --platform android --profile <profile> --non-interactive --output
  rs7BridgeSchool.apk`
- test: replaces pre-release `test` (tag recreated at the built commit) with asset
  `rs7BridgeSchool-test.apk`, --prerelease --latest=false → fixed link
  https://github.com/richardstuart007/rs7-bridgeschool-native/releases/download/test/rs7BridgeSchool-test.apk
- release: GitHub release v<version> with rs7BridgeSchool.apk, --latest

### scripts/releaseAndroid.mjs
- Keeps the checks (gh login, clean + pushed tree, app.json version, new tag) and the fixed-link
  check; EAS-server build, APK download and gh release create removed
- New startWorkflow (gh workflow run android-build.yml on main, purpose=release, profile=preview),
  findRun (the run for HEAD started after now; every RUN_FIND_DELAY_MS = 5000, up to
  RUN_FIND_ATTEMPTS = 12), watchRun (gh run watch --exit-status), sleep

### .claude/CLAUDE.md (private, not committed)
- Android release routine: releases built on GitHub; GitHub test builds + fixed test link;
  testing uncommitted changes with the dev build; Expo-server builds use the shared 15/month

## Testing
- [ ] Step 2 done: EXPO_TOKEN secret exists (GitHub → Settings → Secrets and variables → Actions)
- [ ] After #commit, GitHub → Actions → Android build → Run workflow (purpose test, profile
      preview); it finishes green in roughly 15–30 minutes
- [ ] In its log, the Build APK step shows the Expo keystore being used and the versionCode
      (expected 3 — one more than v1.0.0's 2); note whether it says it incremented it
- [ ] expo.dev builds list: check whether the GitHub build appears there (expected: not)
- [ ] The test link downloads the APK on the phone; it installs over the dev build without
      "App not installed" (restart + fresh download if it does), and runs with no PC
- [ ] In the app: the testing checklist from PLAN_pdfs-and-author-groups (author boxes, PDFs open
      offline, videos, Remove); footer shows v1.0.1
- [ ] GitHub's Releases page: "test" is marked Pre-release and v1.0.0 is still Latest; the
      dashboard link still gives v1.0.0
- [ ] When happy: npm run release:android publishes v1.0.1 from GitHub, and the dashboard link
      then gives v1.0.1
