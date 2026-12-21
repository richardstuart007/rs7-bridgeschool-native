# PLAN_pdfs-and-author-groups — rs7-bridgeschool-native

## Title
Add Gavin Wolpert PDFs, group the list by author (rs7-bridgequiz-native look), release v1.0.1

## Plan

Agreed (2026-12-22):
- Catalogue stays **fixed values in src/constants.ts** (not loaded from the DB or the
  rs7-bridgeschool export); the user edits names there directly. Source of new values: local
  rs7-bridgeschool DB.
- Keep the 11 existing videos with their current names. Add the 4 Gavin Wolpert PDFs with their
  DB rf_desc. No Andrew Robson, no WBF.
- Each row gains `rf_type` ('youtube' | 'pdf', DB values) and `rf_who` (DB key). Author display
  name comes from a `twh_who`-shaped list (`wh_who`, `wh_title`) — not stored on the row, not in
  the title.
- Group by author (rf_who → wh_title), A–Z by wh_title, in the rs7-bridgequiz-native look
  (ListBox green author boxes, ListRow yellow rows).
- On screen never "reference": each row labelled **Video** or **PDF**; screen title
  "rs7 Bridge School". Code names follow trf_reference: VIDEOS → REFERENCES, savedVideos.ts →
  savedReferences.ts.
- PDFs behave like videos: download with progress bar, saved on the phone (app's own storage —
  not visible in My Files; the Gallery album takes only pictures/videos), opened in the phone's
  PDF viewer, readable offline, Remove deletes it. Android only (iPhone is not built yet).

Steps:
- [x] 1. Install expo-intent-launcher via the safe-install skill (user approval first)
- [x] 2. src/types.ts — table_Reference adds `rf_type: 'youtube' | 'pdf'` and `rf_who: string`;
      new type `table_Who` = { wh_who, wh_title }
- [x] 3. src/constants.ts — VIDEOS renamed REFERENCES; rf_type 'youtube' + rf_who on the 11
      videos (PeteHollands ×6, MarkHugger ×5); add the 4 PDFs (rf_who 'GavinWolpert'):
      - Multi Landy — Wolpertbridge/Multi_Landy_Woolsey.pdf
      - 1 Response/Rebid Structure — Wolpertbridge/Master_Series_2_over_1_Lesson_1_System_Structure.pdf
      - 2 Major Fits, Control , Serious 3NT — Wolpertbridge/Master_Series_2_over_1_Lesson_2_Serious_3NT.pdf
      - 3 Scrambling for a fit — Wolpertbridge/Master_Series_2_over_1_Lesson_3_Scrambling_for_a_Fit.pdf
      new WHO list: GavinWolpert/Gavin Wolpert, MarkHugger/Mark Hugger, PeteHollands/Pete Hollands;
      row labels by rf_type (youtube → 'Video', pdf → 'PDF'); colours copied from
      rs7-bridgequiz-native for ListBox/ListRow
- [x] 4. savedVideos.ts → savedReferences.ts — handles both types: videos unchanged (album
      rs7BridgeSchool); PDFs saved in the app's own document storage as `<safe rf_desc>.pdf`;
      saved check / download (progress) / remove for both; open a saved PDF in the phone's
      viewer (expo-intent-launcher VIEW, application/pdf, read permission granted)
- [x] 5. Copy ListBox from rs7-bridgequiz-native into src/components; restyle the row as a
      ListRow-look card (yellow, bold-italic name, detail line "Video"/"PDF") keeping VideoRow's
      behaviour (progress bar, saved mark, Remove) — VideoRow replaced, not kept alongside
- [x] 6. src/app/index.tsx — group REFERENCES by rf_who, one ListBox per author A–Z by
      wh_title; title "rs7 Bridge School"; tapping a video → player as now; tapping a PDF →
      download if needed, then open in the PDF viewer (no player screen)
- [x] 7. Fonts — agreed 2026-12-22: copy Source Sans 3 (APP_FONTS) from rs7-bridgequiz-native
      (installs @expo-google-fonts/source-sans-3, loaded in _layout.tsx)
- [x] 8. npx tsc --noEmit passes
- [ ] 9. Development build for testing (npm run build:android:dev — runs npx/EAS, ask first);
      user tests on the phone
- [ ] 10. Bump app.json expo.version 1.0.0 → 1.0.1; user sends #commit; then (with the user's
      yes) release:
      npm run release:android

## Changes
### package.json / package-lock.json
- expo-intent-launcher ~58.0.3 and @expo-google-fonts/source-sans-3 ^0.4.2 added via
  npx expo install (user approved)

### src/types.ts
- table_Reference adds rf_type ('youtube' | 'pdf') and rf_who; new table_Who (wh_who, wh_title)

### src/constants.ts
- VIDEOS renamed REFERENCES; every row has rf_type and rf_who (PeteHollands ×6, MarkHugger ×5);
  4 Gavin Wolpert PDFs added with their local-DB rf_desc and R2 paths
- New: WHO (3 authors), RF_TYPE_LABELS (youtube → Video, pdf → PDF), APP_BAR_COLOR,
  AUTHOR_COLOR, APP_PALE_COLOR, ROW_COLOR, APP_FONTS (values copied from rs7-bridgequiz-native)

### src/savedVideos.ts → src/savedReferences.ts (git mv)
- Handles videos and PDFs: Android videos still in the rs7BridgeSchool gallery album; PDFs (and
  iPhone videos) in the app's Documents/rs7BridgeSchool folder; saved file ends .mp4 / .pdf
- isVideoSaved / downloadVideo / removeSavedVideo → isReferenceSaved / downloadReference /
  removeSavedReference, taking the catalogue entry; savedVideoUri unchanged
- New openSavedPdf: Android VIEW intent (expo-intent-launcher) with the file's contentUri,
  application/pdf, read permission granted; throws on iPhone (not built yet)

### src/components/ListBox.tsx (new)
- Copied from rs7-bridgequiz-native: pale green box, dark green outline, author heading

### src/components/VideoRow.tsx → src/components/ReferenceRow.tsx (git mv)
- Prop video → reference; butter-yellow ListRow look, black text in APP_FONTS (was orange /
  green rows); detail line "Video · …" / "PDF · …"; saved PDF says "Saved — tap to open";
  keeps ⬇/▶ icon, progress bar and Remove pill

### src/app/index.tsx
- VideosScreen → ReferencesScreen: groups REFERENCES by rf_who into one ListBox per author,
  A–Z by wh_title (unknown rf_who gets its own group headed with the key, so no row is hidden)
- Tap: download if not saved, then a video opens the Player and a PDF opens in the PDF viewer;
  a failed open shows "Could not open — is a PDF viewer installed?" on the row

### src/app/player/[rf_desc].tsx
- savedVideoUri imported from savedReferences

### src/app/_layout.tsx
- Home title "rs7 Bridge School" (was "rs7 Bridge School Videos"); loads Source Sans 3 via
  useFonts before showing the app

### Checks
- npx tsc --noEmit passes
- app.json expo.version 1.0.0 → 1.0.1 (step 10, ready for the release after #commit); package.json
  1.0.5 → 1.0.6 (#commit counter)
- Step 9: dev build started 2026-12-22 (EAS 345a0536-3974-43cd-b95e-d1a0269f3e2f, uploaded from the
  uncommitted working tree)

## Testing
- [ ] Dev build installed on the phone; with the PC dev server running, the home screen title
      is "rs7 Bridge School"
- [ ] Three green author boxes, in order: Gavin Wolpert, Mark Hugger, Pete Hollands
- [ ] Gavin Wolpert holds 4 rows labelled "PDF · …"; Mark Hugger 5 and Pete Hollands 6 rows
      labelled "Video · …"; yellow rows, text in the Source Sans 3 font
- [ ] Tap an unsaved PDF: progress bar, then it opens in the phone's PDF viewer
- [ ] Back in the app the PDF row says "PDF · Saved — tap to open" with Remove; tap it in
      aeroplane mode and it still opens
- [ ] Remove on a PDF deletes it (row back to "Tap to download")
- [ ] Videos still work: download with progress, play, saved video replays offline, Remove
      deletes (system confirmation), saved video still in Gallery → rs7BridgeSchool
- [ ] Videos already saved before this change are still shown as saved (names unchanged)
