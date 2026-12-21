//==============================================================================================
//  1) DESCRIPTION
//    savedReferences — every piece of saved-file handling for videos and PDFs in one place:
//    where a file is saved, whether it is saved, downloading it, the local address to play a
//    video from, opening a PDF, and removing a saved file.
//
//    Exports:
//      isReferenceSaved      — true when the video's .mp4 or the PDF is saved on the phone
//      downloadReference     — downloads the full file from R2 and saves it
//      savedVideoUri         — local address of a saved video for the player, or null
//      openSavedPdf          — opens a saved PDF in the phone's PDF viewer (Android)
//      removeSavedReference  — deletes a saved video or PDF
//
//  2) NOTES
//    Exactly one saved copy per reference, named savedFileName(rf_desc, rf_type), in a folder
//    named SAVED_FOLDER:
//      Android video — a gallery album (expo-media-library), so the one copy shows in both the
//                gallery and the Files app. The download goes to a temp file in the cache
//                folder, is moved into the album, and the temp file is then deleted.
//                Needs the gallery (video) permission; the first download asks for it.
//      Android PDF — the app's own Documents/SAVED_FOLDER folder (the gallery album only takes
//                pictures and videos), so it is not visible in My Files; it opens offline and
//                Remove deletes it.
//      iPhone (video and PDF) — the app's Documents/SAVED_FOLDER folder, shown in the Files app
//                via the UIFileSharingEnabled / LSSupportsOpeningDocumentsInPlace app settings.
//    A reference is identified by rf_desc, which the catalogue guarantees is unique; no clash
//    handling.
//    On Android a failed download can leave a partial file at the destination (iOS moves the
//    file into place only on success), so any partial file is deleted on failure.
//
//  3) CHANGE HISTORY
//    2026-12-22 — was savedVideos.ts; PDFs saved in Documents/SAVED_FOLDER on Android too;
//                 isVideoSaved/downloadVideo/removeSavedVideo renamed isReferenceSaved/
//                 downloadReference/removeSavedReference and take the catalogue entry;
//                 openSavedPdf added; saved file name ends .mp4 or .pdf by rf_type
//==============================================================================================

import { Platform } from 'react-native'
import { Directory, File, Paths } from 'expo-file-system'
import { Album, Asset, getPermissionsAsync, requestPermissionsAsync } from 'expo-media-library'
import { startActivityAsync } from 'expo-intent-launcher'

import { R2_BASE_URL, SAVED_FOLDER } from '@/constants'
import type { table_Reference } from '@/types'

//
//  Android intent values for opening a PDF in another app: the VIEW action, the PDF MIME
//  type, and FLAG_GRANT_READ_URI_PERMISSION so the viewer may read the app's file
//
const ANDROID_ACTION_VIEW = 'android.intent.action.VIEW'
const PDF_MIME_TYPE = 'application/pdf'
const FLAG_GRANT_READ_URI_PERMISSION = 1

const FILE_EXTENSIONS: Record<table_Reference['rf_type'], string> = {
  youtube: '.mp4',
  pdf: '.pdf'
}

//----------------------------------------------------------------------------------
//  isReferenceSaved — whether the video's .mp4 or the PDF is saved on the phone
//  Params:  reference — the catalogue entry
//  Returns: true when the saved copy exists (Android video: false until gallery
//           permission has been granted — it is only asked for on first download)
//----------------------------------------------------------------------------------
export async function isReferenceSaved(reference: table_Reference): Promise<boolean> {
  const { rf_desc, rf_type } = reference
  if (usesAlbum(rf_type)) {
    const asset = await findAlbumAsset(rf_desc)
    const saved = asset !== null
    return saved
  }
  const exists = documentsFile(rf_desc, rf_type).exists
  return exists
}

//----------------------------------------------------------------------------------
//  downloadReference — downloads the full file from R2 and saves it (see NOTES for where)
//  Params:  reference  — the catalogue entry (rf_desc names the file, rf_link locates it)
//           onProgress — called during the download with the fraction done (0 to 1)
//  Returns: nothing; throws when the download or save fails (no partial file is left)
//----------------------------------------------------------------------------------
export async function downloadReference(
  reference: table_Reference,
  onProgress: (fraction: number) => void
): Promise<void> {
  const { rf_desc, rf_link, rf_type } = reference
  const url = `${R2_BASE_URL}/${rf_link}`
  if (usesAlbum(rf_type)) {
    await downloadToAlbum(url, rf_desc, onProgress)
    return
  }
  const folder = documentsFolder()
  folder.create({ intermediates: true, idempotent: true })
  await downloadToFile(url, documentsFile(rf_desc, rf_type), onProgress)
}

//----------------------------------------------------------------------------------
//  savedVideoUri — local address of a saved video, for the player
//  Params:  rf_desc — the video name
//  Returns: the saved copy's URI, or null when the video is not saved
//----------------------------------------------------------------------------------
export async function savedVideoUri(rf_desc: string): Promise<string | null> {
  if (usesAlbum('youtube')) {
    const asset = await findAlbumAsset(rf_desc)
    const uri = asset ? await asset.getUri() : null
    return uri
  }
  const file = documentsFile(rf_desc, 'youtube')
  const uri = file.exists ? file.uri : null
  return uri
}

//----------------------------------------------------------------------------------
//  openSavedPdf — opens a saved PDF in the phone's PDF viewer
//  Params:  rf_desc — the PDF name
//  Returns: nothing; throws when the PDF is not saved, there is no PDF viewer, or the
//           phone is not Android (the iPhone app is not built yet)
//----------------------------------------------------------------------------------
export async function openSavedPdf(rf_desc: string): Promise<void> {
  if (Platform.OS !== 'android') throw new Error('Opening a PDF is only available on Android')
  const file = documentsFile(rf_desc, 'pdf')
  if (!file.exists) throw new Error('PDF is not saved')
  await startActivityAsync(ANDROID_ACTION_VIEW, {
    data: file.contentUri,
    type: PDF_MIME_TYPE,
    flags: FLAG_GRANT_READ_URI_PERMISSION
  })
}

//----------------------------------------------------------------------------------
//  removeSavedReference — deletes a saved video or PDF (no error if it is already gone)
//  Params:  reference — the catalogue entry
//  Returns: nothing; for an Android video the system asks the user to confirm the delete
//----------------------------------------------------------------------------------
export async function removeSavedReference(reference: table_Reference): Promise<void> {
  const { rf_desc, rf_type } = reference
  if (usesAlbum(rf_type)) {
    const asset = await findAlbumAsset(rf_desc)
    if (asset) await asset.delete()
    return
  }
  const file = documentsFile(rf_desc, rf_type)
  if (file.exists) file.delete()
}

//----------------------------------------------------------------------------------
//  usesAlbum — whether a reference is saved in the gallery album (Android videos only)
//  Params:  rf_type — 'youtube' or 'pdf'
//  Returns: true for a video on Android
//----------------------------------------------------------------------------------
function usesAlbum(rf_type: table_Reference['rf_type']): boolean {
  const album = Platform.OS === 'android' && rf_type === 'youtube'
  return album
}

//----------------------------------------------------------------------------------
//  findAlbumAsset — Android: the video's asset in the SAVED_FOLDER gallery album
//  Params:  rf_desc — the video name
//  Returns: the asset, or null when there is no permission, no album, or no such file
//----------------------------------------------------------------------------------
async function findAlbumAsset(rf_desc: string): Promise<Asset | null> {
  const permission = await getPermissionsAsync(false, ['video'])
  if (!permission.granted) return null
  const album = await Album.get(SAVED_FOLDER)
  if (!album) return null
  const fileName = savedFileName(rf_desc, 'youtube')
  const assets = await album.getAssets()
  for (const asset of assets) {
    const assetFileName = await asset.getFilename()
    if (assetFileName === fileName) return asset
  }
  return null
}

//----------------------------------------------------------------------------------
//  documentsFile — the saved-file location in Documents/SAVED_FOLDER (need not exist yet)
//  Params:  rf_desc — the name
//           rf_type — 'youtube' or 'pdf' (gives the extension)
//  Returns: a File in Documents/SAVED_FOLDER named savedFileName(rf_desc, rf_type)
//----------------------------------------------------------------------------------
function documentsFile(rf_desc: string, rf_type: table_Reference['rf_type']): File {
  const file = new File(documentsFolder(), savedFileName(rf_desc, rf_type))
  return file
}

//----------------------------------------------------------------------------------
//  documentsFolder — the app's own folder for saved files (iPhone videos, all PDFs)
//  Returns: Documents/SAVED_FOLDER
//----------------------------------------------------------------------------------
function documentsFolder(): Directory {
  const folder = new Directory(Paths.document, SAVED_FOLDER)
  return folder
}

//----------------------------------------------------------------------------------
//  downloadToAlbum — Android: downloads to a temp file, moves it into the SAVED_FOLDER
//  gallery album, then deletes the temp file so only the album copy remains
//  Params:  url        — full R2 address of the .mp4
//           rf_desc    — the video name
//           onProgress — download fraction callback (0 to 1)
//  Returns: nothing; throws when permission is refused or the download/save fails
//----------------------------------------------------------------------------------
async function downloadToAlbum(
  url: string,
  rf_desc: string,
  onProgress: (fraction: number) => void
): Promise<void> {
  const permission = await requestPermissionsAsync(false, ['video'])
  if (!permission.granted) throw new Error('Gallery permission not granted')
  const tempFile = new File(Paths.cache, savedFileName(rf_desc, 'youtube'))
  try {
    await downloadToFile(url, tempFile, onProgress)
    const album = await Album.get(SAVED_FOLDER)
    if (album) await Asset.create(tempFile.uri, album)
    else await Album.create(SAVED_FOLDER, [tempFile.uri], true)
  } finally {
    //
    //  The album now holds the video — remove the temp copy (one copy only)
    //
    if (tempFile.exists) tempFile.delete()
  }
}

//----------------------------------------------------------------------------------
//  downloadToFile — downloads a URL into a file, overwriting any existing file and
//  deleting a partial file if the download fails
//  Params:  url        — full address to download
//           file       — destination file
//           onProgress — download fraction callback (0 to 1)
//  Returns: nothing; throws when the download fails
//----------------------------------------------------------------------------------
async function downloadToFile(
  url: string,
  file: File,
  onProgress: (fraction: number) => void
): Promise<void> {
  try {
    await File.downloadFileAsync(url, file, {
      idempotent: true,
      onProgress: ({ bytesWritten, totalBytes }) => {
        //
        //  totalBytes is -1 when the server sends no Content-Length
        //
        const fraction = totalBytes > 0 ? bytesWritten / totalBytes : 0
        onProgress(fraction)
      }
    })
  } catch (error) {
    //
    //  Android streams straight into the target file, so a failure can leave a partial
    //  file behind — delete it so a half file is never treated as saved
    //
    if (file.exists) file.delete()
    throw error
  }
}

//----------------------------------------------------------------------------------
//  savedFileName — file name for a saved reference: rf_desc with characters that are not
//  allowed in file names removed, plus .mp4 or .pdf
//  Params:  rf_desc — the name
//           rf_type — 'youtube' or 'pdf'
//  Returns: e.g. 'Bergen Raises.mp4', 'Multi Landy.pdf'
//----------------------------------------------------------------------------------
function savedFileName(rf_desc: string, rf_type: table_Reference['rf_type']): string {
  const safeName = rf_desc.replace(/[\\/:*?"<>|]/g, '').trim()
  const fileName = `${safeName}${FILE_EXTENSIONS[rf_type]}`
  return fileName
}
