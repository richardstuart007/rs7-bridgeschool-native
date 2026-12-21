# PLAN_row-action-buttons — rs7-bridgeschool-native

## Title
Row action buttons, one version number, #nativestatus skill

## Plan

Requested 2026-12-22 (user, after testing the first GitHub test build):
- Line 1: the name and its type on the same line, e.g. "Multi Landy  PDF"
- Line 2: the actions as buttons — Download (green) when not saved; Open + Remove (red) when saved
- Open appears only once it has been downloaded
- Remove the "Tap to …" / "Saved — tap to …" text
- Buttons sit on the right of line 2; when Open exists it is on the left of Remove (user,
  2026-12-22). Download (not saved) in the same place on the right

Agreed (user, 2026-12-22):
- Button label: "Play" for a video, "Open" for a PDF
- Tapping the row itself does nothing — only the buttons act
- Open / Play button: dark green AUTHOR_COLOR outline
- Errors still show on line 2
- AGREED (user, 2026-12-22): Download only saves, never opens — several downloads may run at
  once. Open appears when it finishes. (Several downloads at once already work: progress, saved
  and error state are kept per rf_desc.)
- While downloading: line 2 shows the progress bar + "Downloading 42%" in place of the buttons
- The ⬇ / ▶ icons before the name are dropped
- Errors still show on line 2 (e.g. "Could not open — is a PDF viewer installed?")

Proposed, accepted with #code (2026-12-22):
- One small button component, src/components/RowButton.tsx (label + style: solid green, green
  outline, solid red), used by all three buttons rather than three hand-styled copies
- Download = solid AUTHOR_COLOR (#166534) with white text; Play / Open = AUTHOR_COLOR outline;
  Remove = solid red #dc2626 (the current Remove colour)

Steps:
- [x] 0. src/components/RowButton.tsx
- [x] 1. src/components/ReferenceRow.tsx — new two-line layout and buttons (onDownload / onOpen /
      onRemove props in place of onPress), header updated
- [x] 2. src/app/index.tsx — pass the separate handlers (download only; open only)
- [x] 3. npx tsc --noEmit (passed); user tests with the dev build + npm run start, or a GitHub
      test build after #commit
- [x] 4. One version number (user, 2026-12-22, option B): app.json expo.version set to the
      package.json version (1.0.1 → 1.0.7)
- [x] 5. commit skill (~/.claude/skills/commit/SKILL.md, shared by all projects) step 6: when the
      project has app.json with expo.version, set it to the same bumped version as package.json
      (needs #code — skill files go through the gate)
- [x] 6. .claude/CLAUDE.md Android release routine: one version — #commit bumps both;
      no separate app.json bump before a release

### #nativestatus skill (added 2026-12-22)

Why: the user finds it confusing to know how the PC's code, the GitHub test build and the
latest release relate. A read-only report for any Expo native project.

Agreed (user, 2026-12-22):
- Name `#nativestatus`; runs in any Expo native project (app.json with an `expo` section)
- A Node script in the skill folder prints the report (same output every time; only git and gh,
  read-only — no npm / npx / EAS, no Expo build count)
- Report sections: 1. Git — uncommitted changes (file list), commits not pushed, last commit;
  2. Test build — last test run result + time, the commit it was built from, the test link;
  3. Release — latest release version + time + commit, package.json / app.json versions (match?)
  and the next version, the release link; 4. Where you are — plain-English lines comparing the
  three, with the next step (e.g. "uncommitted changes → #commit then a test build", "test build
  is 2 commits behind", "test has changes not yet released → release when happy")
- Workflow runs labelled test / release via a `run-name` line

Steps:
- [x] 7. .github/workflows/android-build.yml — add
      `run-name: Android build (${{ inputs.purpose }}, ${{ inputs.profile }})`
- [x] 8. ~/.claude/shared/skills/nativestatus/SKILL.md — trigger `#nativestatus`; runs the
      script with node and shows its output as-is; read-only, never changes anything
- [x] 9. ~/.claude/shared/skills/nativestatus/nativeStatus.mjs (ES module, workspace conventions):
      - Stops with a message if the folder is not an Expo app (no app.json `expo`)
      - Repo from `gh repo view`; names (test tag, asset names) read from the workflow's env
        (APK_RELEASE_NAME, APK_TEST_NAME, TEST_TAG); no workflow → says so, git section only
      - Git: `git status --porcelain`, commits not pushed (`git rev-list @{u}..HEAD`), last commit
      - Test build: `gh release view <test tag>` (time, asset), the tag's commit
        (`git ls-remote --tags origin`), last workflow runs (`gh run list`, the run-name shows
        test / release), commits on the PC since that build (`git rev-list --count`)
      - Release: `gh release list` (latest), its tag's commit, versions from package.json and
        app.json, next version = package.json + 1 patch (what the next #commit gives)
      - Where you are: rules comparing PC HEAD / test commit / release commit
- [x] 10. Junction ~/.claude/skills/nativestatus → ~/.claude/shared/skills/nativestatus, and the
      `#nativestatus` entry in ~/.claude/shared/COMMANDS.md
- [x] 11. Run #nativestatus here and check the report matches reality
- [x] 12. nativeStatus.mjs whereYouAre: while a build is running, don't also say "No test build
      yet → Run workflow" (seen in rs7-bridgequiz-native, 2026-12-22, during its first test
      build) — say "The first test build is running" instead; likewise skip "test build is N
      commits behind → run a test build" while a build is running
- [x] 13. nativeStatus.mjs: less detail (user, 2026-12-22: "too much detail") — GIT shows only
      the counts (files not committed, commits not pushed) and the last commit, no file list
      (VS Code shows the files). Agreed shorter version: only the last run; versions on one
      line; shorter advice; no app-footer reminder; no Actions link

## Changes
### app.json
- expo.version 1.0.1 → 1.0.7, the same as package.json (from now on #commit keeps them equal);
  the next #commit makes both 1.0.8, so the next release is v1.0.8

### ~/.claude/skills/commit/SKILL.md (shared, outside the repo)
- Step 6: an Expo app's app.json expo.version is set to the same bumped version as package.json;
  projects without app.json unaffected; checklist and #version-bump exception note updated

### ~/.claude/skills/version-bump/SKILL.md (shared, outside the repo)
- Its dependency-only commit also stages app.json in an Expo app, so the version bump isn't left
  uncommitted

### ~/.claude/shared/COMMANDS.md
- /commit and /version-bump entries kept in sync

### .claude/CLAUDE.md (private, not committed)
- Release routine: one version, bumped by #commit; no separate app.json bump before a release

### .github/workflows/android-build.yml
- run-name `Android build (<purpose>, <profile>)`, so the runs list (and #nativestatus) shows
  test / release; notes and the "release already exists" message now say #commit bumps the version

### scripts/releaseAndroid.mjs
- Notes and the "release already exists" message: the version is bumped by #commit

### ~/.claude/shared/skills/nativestatus/SKILL.md (new, shared, outside the repo)
- `#nativestatus`: runs the script, shows its output as-is; read-only; no npm / npx / EAS

### ~/.claude/shared/skills/nativestatus/nativeStatus.mjs (new, shared, outside the repo)
- Read-only report (git + gh only): GIT, TEST BUILD, RELEASE (with versions), WHERE YOU ARE,
  LINKS; names from the workflow env; stops if not an Expo app
- Junction ~/.claude/skills/nativestatus created on this PC; COMMANDS.md entry added
- Checked here (step 11): the report matched — 7 uncommitted files; test build and v1.0.1 both
  from c95fae2; versions 1.0.7 / 1.0.7; next 1.0.8. Fixed: first changed-file line misaligned;
  "Recent runs" first run on the label line
- Step 12: while a build is running — "The first test build is running" (no test build yet) in
  place of "No test build yet → Run workflow", and no "N commits behind → run a test build";
  node --check passed, report here unchanged (no build running)
- Step 13: shorter report — section labels on the left (GIT / TEST BUILD / RELEASE), GIT counts +
  last commit only, last run only (RUNS_READ = 1), one version line, shorter WHERE YOU ARE lines
  (the "test build has the latest committed code" line dropped), LINKS release + test only;
  SKILL.md and COMMANDS.md updated; output checked here, matches the agreed mock-up

### src/components/RowButton.tsx (new)
- Small rounded button: label, color, variant 'solid' (white text on the colour) or 'outline'
  (coloured border + text); Source Sans 3 bold 13

### src/components/ReferenceRow.tsx
- Two lines: name (bold italic, one line, ellipsis) with the Video / PDF label on the right;
  then the actions on the right — Download (solid AUTHOR_COLOR) when not saved; Play (video) /
  Open (PDF) as AUTHOR_COLOR outline, then Remove (solid red #dc2626) when saved
- While downloading, line 2 is the progress bar + "Downloading 42%"; an error shows on the left
  of line 2
- Row no longer a Pressable (only the buttons act); ⬇ / ▶ icons and the statusLine "Tap to …"
  text removed; props onPress → onDownload + onOpen
- Local constants REMOVE_COLOR, DOWNLOAD_LABEL, REMOVE_LABEL, OPEN_LABELS {youtube 'Play',
  pdf 'Open'}

### src/app/index.tsx
- handlePress → handleDownload (downloads only, never opens) and handleOpen (was openReference;
  clears the row's error first)
- DOWNLOAD_FAILED_MESSAGE 'Download failed — tap to retry' → 'Download failed — try again'
  (rows are no longer tappable)

## Testing
- [ ] An unsaved row: name + type (e.g. "Multi Landy   PDF") on line 1, a green Download button
      on the right of line 2, no "Tap to …" text
- [ ] Tapping the row itself (not a button) does nothing
- [ ] Download: progress bar + "Downloading n%", then Play / Open + red Remove appear; the file
      does NOT open by itself
- [ ] Start Download on two or three rows at once — each shows its own progress and finishes
- [ ] A video shows Play (opens the Player); a PDF shows Open (opens the PDF viewer, also offline)
- [ ] Remove deletes it and the green Download comes back
- [ ] Turn the internet off and Download — "Download failed — try again" shows on line 2
- [ ] Long names cut off with … and don't push the type or buttons off the row
- [ ] After the next #commit: package.json and app.json both say 1.0.8 in that commit, and a
      test build's app footer shows v1.0.8
- [ ] Send #nativestatus now — the short report: GIT shows the count of uncommitted files (no
      list) and WHERE YOU ARE says "#commit, then a test build"
- [ ] After #commit: #nativestatus says the test build is behind; after a test build run, the
      run shows as "Android build (test, preview)" and the test build "same as the PC"
- [ ] Later in rs7-bridgequiz-native: #nativestatus works there too (it needs that project's
      android-build.yml for the GitHub sections)
- [ ] While any test build is running, #nativestatus says "A build is running now" and does not
      also say "Run workflow" or "N commits behind → run a test build"
