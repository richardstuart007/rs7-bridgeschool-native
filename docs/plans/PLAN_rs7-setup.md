# PLAN_rs7-setup — rs7-bridgeschool-native

## Title
rs7 setup — move the fresh copy of bridgeschool-native onto its own rs7 repo

## Plan
- [x] 3) Git and GitHub: gh auth status; check/create repo richardstuart007/rs7-bridgeschool-native (public); git init -b main; origin set; nothing committed until step 9
- [x] 4) Update references: read-only audit table (bridgeschool-native, richardstuart007/<repo>, C:\claude\github, nextjs-shared, *.vercel.app) marked change / keep / decide; STOP if any decide items. Then: package.json name; src/constants.ts APK + latest-release URLs; scripts/releaseAndroid.mjs REPO + header; .claude/CLAUDE.md (title, repo, URLs, paths, remove Outstanding items, add no-build-script note, add release-move outstanding item); "lint": "expo lint" script (decide). Check the update check fails quietly on a 404 from the latest-release call.
- [x] 5) VS Code colour: add workbench.colorCustomizations (teal #0f766e) to .vscode/settings.json, keeping existing settings
- [x] 6) Project .gitignore: keep project-specific Expo/native patterns, remove ones the global ignore covers, .env* backstop at top; confirm AGENTS.md not staged
- [x] 7) #reinstall (no build step — npx tsc --noEmit is the gate); new package-lock.json expected
- [x] 7b) Make it a fresh rs7 app (user, 2026-12-16 — overrides the brief's KEEP UNCHANGED; expo.dev has no project rename). New EAS project richardstuart007-team/rs7-bridgeschool-native with its own new key (old credentials not used; moved to Documents\keys); app.json slug rs7-bridgeschool-native, scheme rs7bridgeschoolnative, name "rs7 Bridge School", version 1.0.0, package com.richardstuart007.rs7bridgeschoolnative; rs7 brand on texts, saved folder (rs7BridgeSchool), release APK (rs7BridgeSchool.apk), README, repo description; release-move item dropped. Dev build from the new project.
- [x] 8) STOP — user tests locally: app starts, main screens and videos work, update check shows no error/banner
- [x] 9) #commit — secrets check (git status --short) reported first, wait for user's #commit; then git log --oneline -3 and git status -sb

## Changes
- Step 3: git init -b main; created public repo richardstuart007/rs7-bridgeschool-native; origin set.
- Step 4: audit done; user decisions — remove lint script, dashboard card as outstanding item, move "Done" to Project facts.
  package.json name -> rs7-bridgeschool-native, "lint" script removed; src/constants.ts + scripts/releaseAndroid.mjs repo -> rs7 (comments note dashboard still on old repo);
  src/types.ts comments next-bridgeschool -> rs7-bridgeschool; .claude/CLAUDE.md title/paths/repo/URL, no-build-script + no-ESLint notes,
  Project facts section, Outstanding items = release move + dashboard card. 404 on latest-release: appVersion.ts returns null quietly, no banner — no fix needed.
- Step 5: .vscode/settings.json teal colourCustomizations added.
- Step 6: .gitignore trimmed (kept *.orig.* too), .env* backstop at top; AGENTS.md ignored by global file (gitignore_global:55).
- Step 7: #reinstall — node_modules/package-lock.json/.next absent (copy left them out); npm install --legacy-peer-deps OK (627 packages, new package-lock.json; npm reports 3 moderate vulnerabilities); no shared package; npx tsc --noEmit passed; build skipped (no build script).
- Step 10 (outside the plan's numbered steps): Claude memory folder was an empty plain folder; replaced with junction -> ~/.claude/shared/memory/c--claude-rs7-rs7-bridgeschool-native (new, empty).
- Step 7b: .gitignore — added credentials.json and credentials/ (EAS keystore download, not covered by global ignore).
- Step 7b: app.json scheme bridgeschoolnative -> rs7bridgeschoolnative (used nowhere else in the code).
- Step 7b: user downloaded old-project credentials (credentials.json + credentials/android/keystore.jks, git-ignored). app.json slug -> rs7-bridgeschool-native; extra.eas.projectId (old d731deb1-...) removed, awaiting eas init. owner/package/name unchanged.
- Step 7b (revised): app.json name -> "rs7 Bridge School", version 1.0.1 -> 1.0.0, android.package -> com.richardstuart007.rs7bridgeschoolnative; releaseAndroid.mjs expo.dev link -> projects/rs7-bridgeschool-native; .claude/CLAUDE.md release routine + Project facts rewritten for a fresh app, release-move outstanding item removed (dashboard card item kept).
- Step 7b: in-app/release texts "Bridge School" -> "rs7 Bridge School" (_layout.tsx titles, index.tsx footer, update.tsx header comment, releaseAndroid.mjs messages + release title); SAVED_FOLDER BridgeSchool -> rs7BridgeSchool (constants.ts, update.tsx comment, CLAUDE.md Decisions). npx tsc --noEmit passed.
- Step 7b: rs7 brand — release APK AndroidBridgeschool.apk -> rs7BridgeSchool.apk (releaseAndroid.mjs ASSET_NAME + comments, temp prefix rs7-bridgeschool-release-, constants.ts ANDROID_APK_URL, update.tsx install text, CLAUDE.md); README.md replaced (Expo template -> rs7 Bridge School: what it is, install, development, release). Repo description not set (not asked).
- Step 7b: npx tsc --noEmit passed; npx eas-cli@latest init --non-interactive --force created @richardstuart007-team/rs7-bridgeschool-native (ID c4cae812-22e9-4a9d-b192-6d6d16afc575), projectId written to app.json; ID added to CLAUDE.md Project facts.
- Step 7b: old key files moved to C:\Users\richa\Documents\keys\bridgeschool-native-OLD (out of repo). Dev build started (EAS_NO_VCS=1, --non-interactive): versionCode initialised to 1, NEW keystore generated in the cloud for the new project; build 6273228f-b659-4fe8-862c-875127e97bab.
- Repo description set: "rs7 Bridge School: Android app for bridge teaching videos".
- Step 7b: dev build 6273228f finished OK (exit 0).
- Step 8: user tested the rs7 dev build on the phone (2026-12-17): titles/footer, download + play, Pictures/rs7BridgeSchool, replay + Remove, no update banner/error — all passed.
- Step 9: secrets check — git status --short: 33 untracked files, no keystore/.jks/.p12/.p8/.key/.pem, no .env*, no credentials.json, no AGENTS.md; .npmrc has no token. Awaiting user's #commit.
- Step 9: #commit — npx tsc --noEmit passed; build skipped (no build script); package.json 1.0.3 -> 1.0.4. Expo SDK update (58.0.26 -> ~58.1.4) added to CLAUDE.md Outstanding items.
