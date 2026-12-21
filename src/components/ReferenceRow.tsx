//==============================================================================================
//  1) DESCRIPTION
//    ReferenceRow — one video or PDF in an author's ListBox: a butter-yellow card (the look of
//    rs7-bridgequiz-native's ListRow) with the name on one line and a detail line below it,
//    e.g. "Video · Tap to download", "PDF · Downloading 42%" (with a progress bar) or
//    "Video · Saved — tap to play". A ⬇ icon before the name while not saved, ▶ once saved;
//    a saved row ends in a small red Remove pill.
//    Tapping the row plays/opens a saved one and downloads an unsaved one (handled by onPress).
//
//    Parameters:
//      reference    — the catalogue entry; rf_desc is the name, rf_type picks Video / PDF
//      isSaved      — true when the file is saved on the phone
//      progress     — download fraction (0 to 1) while downloading, otherwise null
//      errorMessage — message from the last failed download or open, otherwise null
//      onPress      — tap on the row (download then play/open, or play/open if saved)
//      onRemove     — tap on Remove
//
//  2) NOTES
//    The row ignores taps while it is downloading.
//    Icons are plain text symbols followed by U+FE0E (text presentation) so phones draw them as
//    simple symbols rather than colour emoji.
//
//  3) CHANGE HISTORY
//    2026-10-22 — status colours: orange (not saved) / green (saved), ⬇ / ▶ icons, "Saved — tap
//                 to play", Remove is now a small red pill
//    2026-12-22 — was VideoRow; prop video → reference; butter-yellow ListRow look with black
//                 text in APP_FONTS (was orange / green rows); detail line starts with the
//                 Video / PDF label; a saved PDF says "Saved — tap to open"; name on one line
//==============================================================================================

import { Pressable, StyleSheet, Text, View } from 'react-native'

import { APP_FONTS, AUTHOR_COLOR, RF_TYPE_LABELS, ROW_COLOR } from '@/constants'
import type { table_Reference } from '@/types'

const DOWNLOAD_ICON = '⬇︎'
const PLAY_ICON = '▶︎'

type Props = {
  reference: table_Reference
  isSaved: boolean
  progress: number | null
  errorMessage: string | null
  onPress: () => void
  onRemove: () => void
}

export default function ReferenceRow(props: Props) {
  const { reference, isSaved, progress, errorMessage, onPress, onRemove } = props

  const isDownloading = progress !== null
  const showSaved = isSaved && !isDownloading
  const percent = isDownloading ? Math.round(progress * 100) : 0
  const statusText = statusLine(reference.rf_type, isDownloading, percent, errorMessage, isSaved)
  const detailText = `${RF_TYPE_LABELS[reference.rf_type]} · ${statusText}`
  const showProgress = isDownloading
  const progressFillStyle = { width: `${percent}%` as const }
  const icon = showSaved ? PLAY_ICON : DOWNLOAD_ICON
  const showRemove = showSaved

  return (
    <Pressable onPress={onPress} disabled={isDownloading} accessibilityRole='button' style={styles.row}>
      <Text style={styles.icon}>{icon}</Text>
      <View style={styles.textBlock}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode='tail'>
          {reference.rf_desc}
        </Text>
        <Text style={styles.status}>{detailText}</Text>
        {showProgress && (
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, progressFillStyle]} />
          </View>
        )}
      </View>
      {showRemove && (
        <Pressable onPress={onRemove} style={styles.removeButton}>
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
      )}
    </Pressable>
  )
}

//----------------------------------------------------------------------------------------------
//  statusLine — the status part of the detail line
//  Params:  rf_type       — 'youtube' (saved: "tap to play") or 'pdf' (saved: "tap to open")
//           isDownloading — a download is in progress
//           percent       — download percentage (used while downloading)
//           errorMessage  — last failure, or null
//           isSaved       — the file is saved on the phone
//  Returns: e.g. 'Downloading 42%', 'Saved — tap to play', 'Tap to download'
//----------------------------------------------------------------------------------------------
function statusLine(
  rf_type: table_Reference['rf_type'],
  isDownloading: boolean,
  percent: number,
  errorMessage: string | null,
  isSaved: boolean
): string {
  const savedText = rf_type === 'pdf' ? 'Saved — tap to open' : 'Saved — tap to play'
  let text = 'Tap to download'
  if (isDownloading) text = `Downloading ${percent}%`
  else if (errorMessage) text = errorMessage
  else if (isSaved) text = savedText
  return text
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ROW_COLOR,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 12
  },
  icon: { color: AUTHOR_COLOR, fontSize: 20, width: 22, textAlign: 'center' },
  textBlock: { flex: 1, gap: 4 },
  name: { color: '#000000', fontFamily: APP_FONTS.boldItalic, fontSize: 14 },
  status: { color: '#000000', fontFamily: APP_FONTS.regular, fontSize: 14 },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.15)',
    overflow: 'hidden'
  },
  progressFill: { height: 6, backgroundColor: AUTHOR_COLOR },
  removeButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    backgroundColor: '#dc2626'
  },
  removeText: { color: '#ffffff', fontFamily: APP_FONTS.bold, fontSize: 12 }
})
