//==============================================================================================
//  1) DESCRIPTION
//    RowButton — a small rounded button for a list row's actions (ReferenceRow's Download,
//    Play / Open and Remove). Either solid (white text on the colour) or outline (coloured
//    border and text on a clear background).
//
//    Parameters:
//      label   — the button text, e.g. 'Download'
//      color   — the button colour (fill for solid; border and text for outline)
//      variant — 'solid' or 'outline'
//      onPress — tap on the button
//
//  3) CHANGE HISTORY
//    2026-12-22 — new component: solid / outline row action button
//==============================================================================================

import { Pressable, StyleSheet, Text } from 'react-native'

import { APP_FONTS } from '@/constants'

const SOLID_TEXT_COLOR = '#ffffff'

type Props = {
  label: string
  color: string
  variant: 'solid' | 'outline'
  onPress: () => void
}

export default function RowButton(props: Props) {
  const { label, color, variant, onPress } = props

  const isSolid = variant === 'solid'
  const backgroundColor = isSolid ? color : 'transparent'
  const textColor = isSolid ? SOLID_TEXT_COLOR : color
  const buttonStyle = [styles.button, { backgroundColor, borderColor: color }]
  const textStyle = [styles.text, { color: textColor }]

  return (
    <Pressable onPress={onPress} accessibilityRole='button' style={buttonStyle}>
      <Text style={textStyle}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1.5
  },
  text: { fontFamily: APP_FONTS.bold, fontSize: 13 }
})
