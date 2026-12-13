/**
 * 仁愛故事好幫手｜後台總資料庫 Google 試算表雲端嫁接橋樑 (方案 B 專用)
 *
 * 使用方式：
 * 1. 在 Google 雲端硬碟開啟「仁愛故事好幫手_後台總資料庫與系統嫁接總表」（Google 試算表版）
 * 2. 點選上方選單「擴充功能 > Apps Script」，貼上本程式碼並按儲存
 * 3. 點選右上角「部署 > 新增部署作業 > 網頁應用程式」即可取得 API 嫁接網址
 */

const SHEET_MAIN = '01_前場故事與需求主資料表';

function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SHEET_MAIN) || ss.getSheets()[0];
  const rows = sheet.getDataRange().getValues();
  const headers = rows.shift() || [];
  const data = rows.slice(-30).reverse().map(function (r) {
    const obj = {};
    headers.forEach(function (h, i) { obj[h] = r[i]; });
    return obj;
  });
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, count: data.length, records: data }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_MAIN) || ss.getSheets()[0];
    const r = payload.record || {};

    sheet.appendRow([
      r.id || ('RA-' + Date.now()),
      r.date || new Date().toISOString().slice(0, 10),
      r.center || '',
      r.unit || '',
      r.author || '',
      r.who || '',
      r.story || '',
      r.altText || '',
      r.needs || '',
      r.sdgCode || '',
      r.accountCode || '50037774',
      r.status || '1_待後台接球',
      r.owner || '',
      r.reply || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, id: r.id }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
