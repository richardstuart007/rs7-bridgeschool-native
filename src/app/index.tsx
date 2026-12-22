//==============================================================================================
//  1) DESCRIPTION
//    ReferencesScreen — the app's home screen: the catalogue's videos and PDFs grouped by
//    author, one ListBox per author (heading wh_title, authors A–Z) holding one ReferenceRow
//    each, in catalogue order. A row's Download button saves it (with progress); once saved,
//    Play opens a video in the Player, Open opens a PDF in the phone's PDF viewer, and Remove
//    deletes it. Below the list, the installed app version; on Android, an update banner above
//    the list when a newer release exists.
//
//  2) NOTES
//    Saved state is re-read from the phone every time the screen comes into focus, because
//    files can be deleted outside the app.
//    State maps are keyed by rf_desc (unique per catalogue rule), so several downloads can run
//    at once. Download never opens the file.
//    The newer-release check runs once when the screen first mounts (Android only, never in the
//    test build or when running from the PC — TEST_BUILD); any failure simply means no banner.
//    An rf_who missing from WHO still gets its own group, headed with the rf_who itself, so
//    a catalogue row is never hidden.
//
//  3) CHANGE HISTORY
//    2026-10-24 — version footer; Android update banner opening the Update help screen
//    2026-12-22 — was VideosScreen; videos and PDFs (REFERENCES) grouped by author in ListBoxes
//                 of ReferenceRows; a PDF opens in the phone's PDF viewer
//    2026-12-22 — row buttons: handlePress → handleDownload (download only, never opens) and
//                 handleOpen (Play / Open); download-failed message no longer says "tap to retry"
//    2026-12-22 — no release check or update banner in the test build (TEST_BUILD)
//==============================================================================================

import { useCallback, useEffect, useState } from 'react'
import { Platform, ScrollView, StyleSheet, Text } from 'react-native'
import { router, useFocusEffect } from 'expo-router'

import ListBox from '@/components/ListBox'
import ReferenceRow from '@/components/ReferenceRow'
import UpdateBanner from '@/components/UpdateBanner'
import { appVersion, isNewerVersion, latestReleaseVersion } from '@/appVersion'
import { APP_FONTS, REFERENCES, TEST_BUILD, WHO } from '@/constants'
import { downloadReference, isReferenceSaved, openSavedPdf, removeSavedReference } from '@/savedReferences'
import type { table_Reference } from '@/types'

const DOWNLOAD_FAILED_MESSAGE = 'Download failed — try again'
const PDF_OPEN_FAILED_MESSAGE = 'Could not open — is a PDF viewer installed?'

export default function ReferencesScreen() {
  const [savedByDesc, setSavedByDesc] = useState<Record<string, boolean>>({})
  const [progressByDesc, setProgressByDesc] = useState<Record<string, number>>({})
  const [errorByDesc, setErrorByDesc] = useState<Record<string, string>>({})
  const [latestVersion, setLatestVersion] = useState<string | null>(null)

  useEffect(() => {
    async function checkForUpdate() {
      if (Platform.OS !== 'android' || TEST_BUILD) return
      const version = await latestReleaseVersion()
      setLatestVersion(version)
    }
    checkForUpdate()
  }, [])

  //
  //  Re-read saved state whenever the screen is shown (callback must stay an arrow:
  //  useFocusEffect requires a memoised function)
  //
  useFocusEffect(
    useCallback(() => {
      refreshSaved()
    }, [])
  )

  //----------------------------------------------------------------------------------------------
  //  refreshSaved — reads from the phone which catalogue videos and PDFs are saved
  //----------------------------------------------------------------------------------------------
  async function refreshSaved(): Promise<void> {
    try {
      const saved: Record<string, boolean> = {}
      for (const reference of REFERENCES) saved[reference.rf_desc] = await isReferenceSaved(reference)
      setSavedByDesc(saved)
    } catch (error) {
      console.error('Saved files could not be checked: ' + (error as Error).message)
    }
  }

  //----------------------------------------------------------------------------------------------
  //  handleDownload — downloads a reference to the phone (with progress); never opens it, so
  //  several downloads can run at once
  //  Params:  reference — the catalogue entry whose Download was tapped
  //----------------------------------------------------------------------------------------------
  async function handleDownload(reference: table_Reference): Promise<void> {
    const { rf_desc } = reference
    setErrorByDesc(prev => withoutKey(prev, rf_desc))
    try {
      setProgressByDesc(prev => ({ ...prev, [rf_desc]: 0 }))
      await downloadReference(reference, fraction => {
        setProgressByDesc(prev => ({ ...prev, [rf_desc]: fraction }))
      })
      setSavedByDesc(prev => ({ ...prev, [rf_desc]: true }))
    } catch (error) {
      console.error('Download failed, nothing saved: ' + (error as Error).message)
      setErrorByDesc(prev => ({ ...prev, [rf_desc]: DOWNLOAD_FAILED_MESSAGE }))
    } finally {
      setProgressByDesc(prev => withoutKey(prev, rf_desc))
    }
  }

  //----------------------------------------------------------------------------------------------
  //  handleOpen — opens a saved reference: a video in the Player, a PDF in the phone's
  //  PDF viewer (shows a row message when no viewer can open it)
  //  Params:  reference — the saved catalogue entry whose Play / Open was tapped
  //----------------------------------------------------------------------------------------------
  async function handleOpen(reference: table_Reference): Promise<void> {
    const { rf_desc, rf_type } = reference
    setErrorByDesc(prev => withoutKey(prev, rf_desc))
    if (rf_type === 'youtube') {
      openPlayer(rf_desc)
      return
    }
    try {
      await openSavedPdf(rf_desc)
    } catch (error) {
      console.error('PDF could not be opened: ' + (error as Error).message)
      setErrorByDesc(prev => ({ ...prev, [rf_desc]: PDF_OPEN_FAILED_MESSAGE }))
    }
  }

  //----------------------------------------------------------------------------------------------
  //  handleRemove — deletes a saved video or PDF, then re-reads saved state (for an Android
  //  video the user can decline the system delete confirmation)
  //  Params:  reference — the catalogue entry
  //----------------------------------------------------------------------------------------------
  async function handleRemove(reference: table_Reference): Promise<void> {
    try {
      await removeSavedReference(reference)
    } catch (error) {
      console.error('Saved file could not be removed: ' + (error as Error).message)
    }
    await refreshSaved()
  }

  const whoGroups = authorGroups(REFERENCES).map(group => ({
    rf_who: group.rf_who,
    wh_title: group.wh_title,
    rows: group.references.map(reference => ({
      reference,
      isSaved: savedByDesc[reference.rf_desc] ?? false,
      progress: progressByDesc[reference.rf_desc] ?? null,
      errorMessage: errorByDesc[reference.rf_desc] ?? null
    }))
  }))
  const installedVersion = appVersion()
  const showUpdateBanner = latestVersion !== null && isNewerVersion(latestVersion, installedVersion)
  const bannerVersion = latestVersion ?? ''
  const versionText = `rs7 Bridge School v${installedVersion}`

  return (
    <ScrollView contentContainerStyle={styles.list}>
      {showUpdateBanner && <UpdateBanner latestVersion={bannerVersion} onPress={openUpdate} />}
      {whoGroups.map(group => (
        <ListBox key={group.rf_who} heading={group.wh_title}>
          {group.rows.map(row => (
            <ReferenceRow
              key={row.reference.rf_desc}
              reference={row.reference}
              isSaved={row.isSaved}
              progress={row.progress}
              errorMessage={row.errorMessage}
              onDownload={() => handleDownload(row.reference)}
              onOpen={() => handleOpen(row.reference)}
              onRemove={() => handleRemove(row.reference)}
            />
          ))}
        </ListBox>
      ))}
      <Text style={styles.version}>{versionText}</Text>
    </ScrollView>
  )
}

//----------------------------------------------------------------------------------------------
//  authorGroups — the catalogue grouped by author
//  Params:  references — the catalogue, in its own order
//  Returns: one group per rf_who, A–Z by wh_title (the rf_who itself when it is not in WHO),
//           each holding its references in catalogue order
//----------------------------------------------------------------------------------------------
function authorGroups(
  references: table_Reference[]
): { rf_who: string; wh_title: string; references: table_Reference[] }[] {
  const groups: { rf_who: string; wh_title: string; references: table_Reference[] }[] = []
  for (const reference of references) {
    const group = groups.find(g => g.rf_who === reference.rf_who)
    if (group) {
      group.references.push(reference)
      continue
    }
    const who = WHO.find(w => w.wh_who === reference.rf_who)
    const wh_title = who?.wh_title ?? reference.rf_who
    groups.push({ rf_who: reference.rf_who, wh_title, references: [reference] })
  }
  groups.sort((a, b) => a.wh_title.localeCompare(b.wh_title))
  return groups
}

//----------------------------------------------------------------------------------------------
//  openPlayer — navigates to the Player for a saved video
//  Params:  rf_desc — the video name
//----------------------------------------------------------------------------------------------
function openPlayer(rf_desc: string): void {
  router.push({ pathname: '/player/[rf_desc]', params: { rf_desc } })
}

//----------------------------------------------------------------------------------------------
//  openUpdate — navigates to the Update help screen
//----------------------------------------------------------------------------------------------
function openUpdate(): void {
  router.push('/update')
}

//----------------------------------------------------------------------------------------------
//  withoutKey — copy of a state map with one key removed
//  Params:  map — the state map
//           key — the key to drop
//  Returns: the new map
//----------------------------------------------------------------------------------------------
function withoutKey<T>(map: Record<string, T>, key: string): Record<string, T> {
  const copy = { ...map }
  delete copy[key]
  return copy
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  version: { color: '#9ca3af', fontFamily: APP_FONTS.regular, fontSize: 12, textAlign: 'center', marginTop: 12 }
})
