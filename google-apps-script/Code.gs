const REGISTRATION_SHEET_NAME = 'Đăng ký học';
const REGISTRATION_SHEET_ID_PROPERTY = 'NNAKIDDY_REGISTRATION_SPREADSHEET_ID';

/** Run once from the Apps Script editor to create the private registration sheet. */
function setupRegistrationSheet() {
  const spreadsheet = SpreadsheetApp.create('NnaKiddy - Đăng ký học');
  const sheet = spreadsheet.getSheets()[0];
  sheet.setName(REGISTRATION_SHEET_NAME);
  sheet.appendRow(['Thời gian đăng ký', 'Tên phụ huynh', 'Số điện thoại', 'Độ tuổi của bé', 'Nội dung cần tư vấn']);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, 5).setFontWeight('bold').setBackground('#EAF2FA');
  sheet.setColumnWidths(1, 5, 190);
  PropertiesService.getScriptProperties().setProperty(REGISTRATION_SHEET_ID_PROPERTY, spreadsheet.getId());
  console.log('Registration spreadsheet: ' + spreadsheet.getUrl());
  return spreadsheet.getUrl();
}

/** Receives the public registration form and appends one row to the private sheet. */
function doPost(e) {
  try {
    const params = (e && e.parameter) || {};
    // Silently accept bot submissions that fill the hidden honeypot field.
    if (params.website) return resultPage_(true);
    if (params.consent !== 'on' || !params.parent || !params.phone || !params.childAge) {
      return resultPage_(false);
    }

    const spreadsheetId = PropertiesService.getScriptProperties().getProperty(REGISTRATION_SHEET_ID_PROPERTY);
    if (!spreadsheetId) return resultPage_(false);
    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(REGISTRATION_SHEET_NAME);
    if (!sheet) return resultPage_(false);

    // Store submitted values as text so spreadsheet formulas cannot be injected.
    const row = [
      new Date(),
      safeText_(params.parent),
      safeText_(params.phone),
      safeText_(params.childAge),
      safeText_(params.note || '')
    ];
    const nextRow = sheet.getLastRow() + 1;
    sheet.getRange(nextRow, 2, 1, 4).setNumberFormat('@');
    sheet.getRange(nextRow, 1, 1, row.length).setValues([row]);
    return resultPage_(true);
  } catch (error) {
    console.error(error);
    return resultPage_(false);
  }
}

function safeText_(value) {
  const text = String(value).trim().slice(0, 1000);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function resultPage_(success) {
  const message = JSON.stringify({ type: 'nnakiddy-registration', success: Boolean(success) });
  return HtmlService.createHtmlOutput(
    '<!doctype html><meta charset="utf-8"><script>window.top.postMessage(' + message + ', "*");</script>'
  );
}
