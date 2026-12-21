//==============================================================================================
//  1) DESCRIPTION
//    ListBox — the pale green box, outlined in dark green, around one author's rows on the
//    home screen, headed with the author's name. Copied from rs7-bridgequiz-native so both
//    apps look alike. The box itself is not tappable; the rows inside it are.
//
//    Parameters:
//      heading  — optional bold title at the top of the box, the author's name (wh_title)
//      children — the rows
//
//  3) CHANGE HISTORY
//    2026-12-22 — new: copied from rs7-bridgequiz-native's ListBox
//==============================================================================================

import type { ReactNode } from 'react'
import { StyleSheet, Text, View } from 'react-native'

import { APP_BAR_COLOR, APP_FONTS, APP_PALE_COLOR, AUTHOR_COLOR } from '@/constants'

type Props = {
  heading?: string
  children: ReactNode
}

export default function ListBox(props: Props) {
  const { heading, children } = props

  const showHeading = heading !== undefined

  return (
    <View style={styles.box}>
      {showHeading && <Text style={styles.heading}>{heading}</Text>}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  box: {
    gap: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: APP_BAR_COLOR,
    backgroundColor: APP_PALE_COLOR,
    padding: 12
  },
  heading: { fontFamily: APP_FONTS.bold, fontSize: 16, color: AUTHOR_COLOR }
})
