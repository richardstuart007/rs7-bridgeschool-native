//==============================================================================================
//  1) DESCRIPTION
//    The project's single constants file — every tunable value, including the whole video
//    catalogue.
//
//    R2_BASE_URL  — public Cloudflare R2 bucket address; each video's rf_link is appended to it
//    TEST_BUILD   — true in the test build ("rs7 Bridge School (test)": eas.json's `test`
//                   profile sets EXPO_PUBLIC_DISTRIBUTION='test'; app.config.ts gives it its own
//                   package, so it installs alongside the real app) and when running locally
//                   from the PC (__DEV__, always false in a built APK)
//    SAVED_FOLDER — name of the folder saved videos are kept in on the phone; the test build
//                   has its own (it is a separate app to Android and can't see the real app's)
//    REFERENCES   — the catalogue of videos and PDFs, fixed values edited here by hand;
//                   rf_desc must be unique (it is the saved file name)
//    WHO          — the authors (twh_who) of the catalogue, giving each rf_who its heading
//    RF_TYPE_LABELS — the label shown on a row for its rf_type: 'Video' or 'PDF'
//    APP_BAR_COLOR  — dark emerald green: ListBox's outline (copied from rs7-bridgequiz-native)
//    APP_BAR_TEST_COLOR — dark red: the top bar in the test build (TEST_BUILD), so it can't be
//                     mistaken for the real app (same value as rs7-bridgequiz-native)
//    AUTHOR_COLOR   — clearer dark green: the author name heading a ListBox
//    APP_PALE_COLOR — pale green: ListBox's background
//    ROW_COLOR      — butter yellow: a row in a ListBox (text is black)
//    APP_FONTS      — the app's own font, Source Sans 3, loaded in _layout.tsx: regular, bold
//                     and bold italic. One family per style, so never combine them with
//                     fontWeight or fontStyle
//    ANDROID_APK_URL — fixed public download of the newest Android release (GitHub "latest"
//                      release asset); never change (richard-dashboard still links to the old repo)
//    GITHUB_LATEST_RELEASE_URL — GitHub API address of the newest release, read by the
//                      update banner to learn the latest version
//
//  2) NOTES
//    r2.dev addresses are rate-limited and not meant for production — connect a custom domain
//    to the bucket before release; only R2_BASE_URL then changes.
//
//  3) CHANGE HISTORY
//    2026-12-22 — VIDEOS renamed REFERENCES, each row adds rf_type and rf_who; 4 Gavin Wolpert
//                 PDFs added; WHO, RF_TYPE_LABELS, the ListBox/row colours and APP_FONTS added
//    2026-12-22 — TEST_BUILD and APP_BAR_TEST_COLOR added; SAVED_FOLDER is rs7BridgeSchool-test
//                 in the test build (copied from rs7-bridgequiz-native)
//==============================================================================================

import type { table_Reference, table_Who } from '@/types'

export const R2_BASE_URL = 'https://pub-13d8924a0e08436b9490bcbee03bb453.r2.dev'

export const TEST_BUILD = __DEV__ || process.env.EXPO_PUBLIC_DISTRIBUTION === 'test'

export const SAVED_FOLDER = TEST_BUILD ? 'rs7BridgeSchool-test' : 'rs7BridgeSchool'

export const ANDROID_APK_URL =
  'https://github.com/richardstuart007/rs7-bridgeschool-native/releases/latest/download/rs7BridgeSchool.apk'

export const GITHUB_LATEST_RELEASE_URL =
  'https://api.github.com/repos/richardstuart007/rs7-bridgeschool-native/releases/latest'

export const APP_BAR_COLOR = '#1F4D3A'
export const APP_BAR_TEST_COLOR = '#8B1E1E'
export const AUTHOR_COLOR = '#166534'
export const APP_PALE_COLOR = '#E3EDE6'
export const ROW_COLOR = '#FFF4CC'

export const APP_FONTS = {
  regular: 'SourceSans3_400Regular',
  bold: 'SourceSans3_700Bold',
  boldItalic: 'SourceSans3_700Bold_Italic'
}

export const RF_TYPE_LABELS: Record<table_Reference['rf_type'], string> = {
  youtube: 'Video',
  pdf: 'PDF'
}

export const WHO: table_Who[] = [
  { wh_who: 'GavinWolpert', wh_title: 'Gavin Wolpert' },
  { wh_who: 'MarkHugger', wh_title: 'Mark Hugger' },
  { wh_who: 'PeteHollands', wh_title: 'Pete Hollands' }
]

export const REFERENCES: table_Reference[] = [
  {
    rf_desc: 'Two Way Checkback',
    rf_link: 'Hollands/Two_Way_Checkback.mp4',
    rf_type: 'youtube',
    rf_who: 'PeteHollands'
  },
  {
    rf_desc: 'Bergen Raises',
    rf_link: 'Hollands/Bergen_Raises.mp4',
    rf_type: 'youtube',
    rf_who: 'PeteHollands'
  },
  {
    rf_desc: 'Redoubles',
    rf_link: 'Hollands/Redoubles_In_Bridge.mp4',
    rf_type: 'youtube',
    rf_who: 'PeteHollands'
  },
  {
    rf_desc: 'Cue Bids 1st and 2nd Round Controls',
    rf_link: 'Hollands/Cue_Bidding_-_1st_and_2nd_Round_controls.mp4',
    rf_type: 'youtube',
    rf_who: 'PeteHollands'
  },
  {
    rf_desc: 'Michaels Cue Bid',
    rf_link: 'Hollands/Michaels_Cue_Bid.mp4',
    rf_type: 'youtube',
    rf_who: 'PeteHollands'
  },
  {
    rf_desc: 'Quantitative 4NT',
    rf_link: 'Hollands/Quantitative_4NT.mp4',
    rf_type: 'youtube',
    rf_who: 'PeteHollands'
  },
  {
    rf_desc: 'Lebensohl: Part 1 Introducing the 2NT relay bid',
    rf_link: 'Lebensohl/Lebensohl__Part_1_Introducing_the_2NT_relay_bid.mp4',
    rf_type: 'youtube',
    rf_who: 'MarkHugger'
  },
  {
    rf_desc: 'Lebensohl: Part 2 Direct bids at the 2 level',
    rf_link: 'Lebensohl/Lebensohl__Part_2_Direct_bids_on_the_2_level_are_sign_offs.mp4',
    rf_type: 'youtube',
    rf_who: 'MarkHugger'
  },
  {
    rf_desc: 'Lebensohl: Part 3 Cuebid Stayman',
    rf_link: 'Lebensohl/Lebensohl__Part_3_Cuebid_Stayman.mp4',
    rf_type: 'youtube',
    rf_who: 'MarkHugger'
  },
  {
    rf_desc: 'Lebensohl: Part 4 Game auctions without majors',
    rf_link: 'Lebensohl/Lebensohl__Part_4_Game_auctions_without_majors.mp4',
    rf_type: 'youtube',
    rf_who: 'MarkHugger'
  },
  {
    rf_desc: 'Lebensohl: Part 5 The Negative Double',
    rf_link: 'Lebensohl/Lebensohl__Part_5_The_Negative_Double.mp4',
    rf_type: 'youtube',
    rf_who: 'MarkHugger'
  },
  {
    rf_desc: 'Multi Landy',
    rf_link: 'Wolpertbridge/Multi_Landy_Woolsey.pdf',
    rf_type: 'pdf',
    rf_who: 'GavinWolpert'
  },
  {
    rf_desc: '1 Response/Rebid Structure',
    rf_link: 'Wolpertbridge/Master_Series_2_over_1_Lesson_1_System_Structure.pdf',
    rf_type: 'pdf',
    rf_who: 'GavinWolpert'
  },
  {
    rf_desc: '2 Major Fits, Control , Serious 3NT',
    rf_link: 'Wolpertbridge/Master_Series_2_over_1_Lesson_2_Serious_3NT.pdf',
    rf_type: 'pdf',
    rf_who: 'GavinWolpert'
  },
  {
    rf_desc: '3 Scrambling for a fit',
    rf_link: 'Wolpertbridge/Master_Series_2_over_1_Lesson_3_Scrambling_for_a_Fit.pdf',
    rf_type: 'pdf',
    rf_who: 'GavinWolpert'
  }
]
