//==============================================================================================
//  1) DESCRIPTION
//    ReferenceRow — one video or PDF in an author's ListBox: a butter-yellow card (the look of
//    rs7-bridgequiz-native's ListRow) with two lines.
//      Line 1: the name, with its type (Video / PDF) on the right.
//      Line 2: the actions — a green Download button on the right when not saved; when saved,
//              a green Play (video) or Open (PDF) on the left and a red Remove on the right.
//              While downloading, a progress bar and "Downloading 42%" instead; an error
//              message shows in the space between / beside the buttons.
//
//    Parameters:
//      reference    — the catalogue entry; rf_desc is the name, rf_type picks Video / PDF
//      isSaved      — true when the file is saved on the phone
//      progress     — download fraction (0 to 1) while downloading, otherwise null
//      errorMessage — message from the last failed download or open, otherwise null
//      onDownload   — tap on Download
//      onOpen       — tap on Play / Open
//      onRemove     — tap on Remove
//
//  2) NOTES
//    The row itself is not tappable — only its buttons act.
//
//  3) CHANGE HISTORY
//    2026-10-22 — status colours: orange (not saved) / green (saved), ⬇ / ▶ icons, "Saved — tap
//                 to play", Remove is now a small red pill
//    2026-12-22 — was VideoRow; prop video → reference; butter-yellow ListRow look with black
//                 text in APP_FONTS (was orange / green rows); detail line starts with the
//                 Video / PDF label; a saved PDF says "Saved — tap to open"; name on one line
//    2026-12-22 — two lines: name + type, then RowButton actions on the right (Download; Play /
//                 Open + Remove); onPress → onDownload / onOpen; row no longer tappable; the
//                 ⬇ / ▶ icons and the "Tap to …" text removed
//    2026-12-23 — Play / Open is solid green (as Download) and sits on the left; Remove stays
//                 on the right
//==============================================================================================

import { StyleSheet, Text, View } from 'react-native'

import RowButton from '@/components/RowButton'
import { APP_FONTS, AUTHOR_COLOR, RF_TYPE_LABELS, ROW_COLOR } from '@/constants'
import type { table_Reference } from '@/types'

const REMOVE_COLOR = '#dc2626'
const DOWNLOAD_LABEL = 'Download'
const REMOVE_LABEL = 'Remove'
const OPEN_LABELS: Record<table_Reference['rf_type'], string> = { youtube: 'Play', pdf: 'Open' }

type Props = {
  reference: table_Reference
  isSaved: boolean
  progress: number | null
  errorMessage: string | null
  onDownload: () => void
  onOpen: () => void
  onRemove: () => void
}

export default function ReferenceRow(props: Props) {
  const { reference, isSaved, progress, errorMessage, onDownload, onOpen, onRemove } = props

  const isDownloading = progress !== null
  const percent = isDownloading ? Math.round(progress * 100) : 0
  const downloadingText = `Downloading ${percent}%`
  const progressFillStyle = { width: `${percent}%` as const }
  const typeLabel = RF_TYPE_LABELS[reference.rf_type]
  const openLabel = OPEN_LABELS[reference.rf_type]
  const showProgress = isDownloading
  const showDownload = !isDownloading && !isSaved
  const showSavedButtons = !isDownloading && isSaved
  const showError = !isDownloading && errorMessage !== null
  const errorText = showError ? errorMessage : ''

  return (
    <View style={styles.row}>
      <View style={styles.line}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode='tail'>
          {reference.rf_desc}
        </Text>
        <Text style={styles.type}>{typeLabel}</Text>
      </View>
      {showProgress && (
        <View style={styles.line}>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, progressFillStyle]} />
          </View>
          <Text style={styles.status}>{downloadingText}</Text>
        </View>
      )}
      {!showProgress && (
        <View style={styles.line}>
          {showSavedButtons && (
            <RowButton label={openLabel} color={AUTHOR_COLOR} variant='solid' onPress={onOpen} />
          )}
          <Text style={styles.error}>{errorText}</Text>
          {showDownload && (
            <RowButton label={DOWNLOAD_LABEL} color={AUTHOR_COLOR} variant='solid' onPress={onDownload} />
          )}
          {showSavedButtons && (
            <RowButton label={REMOVE_LABEL} color={REMOVE_COLOR} variant='solid' onPress={onRemove} />
          )}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: ROW_COLOR,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 14,
    gap: 8
  },
  line: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  name: { flex: 1, color: '#000000', fontFamily: APP_FONTS.boldItalic, fontSize: 14 },
  type: { color: '#000000', fontFamily: APP_FONTS.regular, fontSize: 14 },
  status: { color: '#000000', fontFamily: APP_FONTS.regular, fontSize: 14 },
  error: { flex: 1, color: '#000000', fontFamily: APP_FONTS.regular, fontSize: 14 },
  progressTrack: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.15)',
    overflow: 'hidden'
  },
  progressFill: { height: 6, backgroundColor: AUTHOR_COLOR }
})
