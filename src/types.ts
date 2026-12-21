//==============================================================================================
//  1) DESCRIPTION
//    Data shapes for the app. Field names match rs7-bridgeschool's database columns exactly
//    (no aliases), holding only the columns this app uses.
//
//    table_Reference — one video or PDF (rs7-bridgeschool trf_reference):
//      rf_desc — the name; shown on screen and used as the saved file name
//      rf_link — the file's path in R2, prefixed with R2_BASE_URL at download time
//      rf_type — 'youtube' for a video (the DB value, though the file is an .mp4 on R2) or 'pdf'
//      rf_who  — the author key, matching table_Who.wh_who
//
//    table_Who — one author (rs7-bridgeschool twh_who):
//      wh_who   — the author key
//      wh_title — the author's name, shown as the heading of their group
//
//  3) CHANGE HISTORY
//    2026-12-22 — table_Reference adds rf_type and rf_who; new table_Who
//==============================================================================================

export type table_Reference = {
  rf_desc: string
  rf_link: string
  rf_type: 'youtube' | 'pdf'
  rf_who: string
}

export type table_Who = {
  wh_who: string
  wh_title: string
}
