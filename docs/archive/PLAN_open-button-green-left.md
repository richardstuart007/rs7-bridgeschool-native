# PLAN_open-button-green-left — rs7-bridgeschool-native

## Title
Play / Open button: solid green, on the left

## Plan

Why (user, 2026-12-23): the Play / Open button should look like Download (green background)
and sit on the left.

Agreed layout (user, 2026-12-23 — "Only Play/Open left"):

    Not saved:  [name ………………… type]
                                     [Download]
    Saved:      [Play]                 [Remove]
    Error:      [Play]  message        [Remove]    (not saved: message  [Download])

Steps:
- [x] 1. src/components/ReferenceRow.tsx — Play / Open uses variant 'solid' (AUTHOR_COLOR, white
      text, as Download); saved line 2 = Play / Open on the left, error message in the middle
      (flex), Remove on the right. Not-saved line 2 unchanged (message, then Download on the
      right). Header description + CHANGE HISTORY
- [x] 2. npx tsc --noEmit

Note: RowButton's 'outline' variant is then unused; it is left as it is (no change to RowButton).

## Changes
### src/components/ReferenceRow.tsx
- Saved row, line 2: Play / Open first (left), variant 'solid' AUTHOR_COLOR (was 'outline', on the
  right next to Remove); error text in the middle (flex); Remove last (right). The `buttons`
  wrapper style is no longer needed and is removed
- Not-saved row unchanged: error text, then Download on the right
- Header description + CHANGE HISTORY

npx tsc --noEmit: passed.

## Testing
- [ ] A saved video: line 2 shows a green "Play" (white text, same look as Download) on the left
      and a red "Remove" on the right; Play plays, Remove removes
- [ ] A saved PDF: green "Open" on the left, red "Remove" on the right; Open opens the PDF
- [ ] A not-saved row: green "Download" on the right, as before
- [ ] Long names still end in "…" on line 1; the type (Video / PDF) stays on the right
