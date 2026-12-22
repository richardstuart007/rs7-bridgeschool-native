//==============================================================================================
//  1) DESCRIPTION
//    RootLayout — the app's navigator: a stack of the home list (index), the Player and the
//    Update help screen. Loads the app's own font (Source Sans 3, APP_FONTS) first and shows
//    nothing until it has loaded.
//
//  2) NOTES
//    If the font fails to load the app still opens (text falls back to the phone's font).
//    In the test build (TEST_BUILD) the home title says "(test)" and the header is dark red
//    with white text; the real app keeps the default header.
//
//  3) CHANGE HISTORY
//    2026-12-22 — home title "rs7 Bridge School" (was "rs7 Bridge School Videos"); loads
//                 Source Sans 3 (copied from rs7-bridgequiz-native)
//    2026-12-22 — test build: title "rs7 Bridge School (test)", dark red header
//==============================================================================================

import { Stack } from 'expo-router'
import { SourceSans3_400Regular } from '@expo-google-fonts/source-sans-3/400Regular'
import { SourceSans3_700Bold } from '@expo-google-fonts/source-sans-3/700Bold'
import { SourceSans3_700Bold_Italic } from '@expo-google-fonts/source-sans-3/700Bold_Italic'
import { useFonts } from 'expo-font'

import { APP_BAR_TEST_COLOR, TEST_BUILD } from '@/constants'

const APP_NAME = TEST_BUILD ? 'rs7 Bridge School (test)' : 'rs7 Bridge School'
const TEST_HEADER_TEXT_COLOR = '#FFFFFF'
const STACK_SCREEN_OPTIONS = TEST_BUILD
  ? { headerStyle: { backgroundColor: APP_BAR_TEST_COLOR }, headerTintColor: TEST_HEADER_TEXT_COLOR }
  : {}

export default function RootLayout() {
  const [fontsLoaded, fontsError] = useFonts({
    SourceSans3_400Regular,
    SourceSans3_700Bold,
    SourceSans3_700Bold_Italic
  })

  const waitingForFonts = !fontsLoaded && !fontsError
  if (waitingForFonts) return null

  return (
    <Stack screenOptions={STACK_SCREEN_OPTIONS}>
      <Stack.Screen name='index' options={{ title: APP_NAME }} />
      <Stack.Screen name='player/[rf_desc]' options={{ title: '' }} />
      <Stack.Screen name='update' options={{ title: 'Update rs7 Bridge School' }} />
    </Stack>
  )
}
