// গীতির জমার খাতা: takes what people give inside গীতি and keeps it, private, in this Google account's Drive.
// Nothing reaches the site until its row in the sheet says অনুমোদিত. Approved recordings also move to a folder anyone can open.
// Setup steps: README.md beside this file.
const OPEN_FOLDER = '1xWbQNN6oG372VEgAQ2e42LaElVkZsGNB'; // "গীতি: সবার দেওয়া কণ্ঠ", shared with anyone who has the link
const WAIT = 'অপেক্ষায়', YES = 'অনুমোদিত', NO = 'বাতিল';
const HEAD = ['রসিদ', 'সময়', 'অবস্থা', 'ধরন', 'বাক্য', 'লেখা', 'এলাকা', 'নাম', '১৮+ বা অভিভাবকের অনুমতি', 'রেকর্ডিং', 'ফাইল আইডি'];
const COL = { id: 0, at: 1, state: 2, kind: 3, line: 4, text: 5, place: 6, name: 7, adult: 8, link: 9, file: 10 };
const KINDS = ['voice', 'dialect', 'fix', 'song', 'story', 'idea'], SPOKEN = ['voice', 'dialect'];
const AUDIO = { 'audio/webm': 'webm', 'audio/mp4': 'm4a', 'audio/ogg': 'ogg' };
const MAX_AUDIO = 3 * 1024 * 1024, PER_DAY = 200, KEEP_FREE = 1024 * 1024 * 1024;

// Run this once by hand. It makes the private folder, the sheet and the two triggers. Running it again is harmless.
function setup() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty('SHEET')) {
    const folder = DriveApp.createFolder('গীতি: যাচাইয়ের অপেক্ষায়');
    const book = SpreadsheetApp.create('গীতির জমার খাতা'), s = book.getSheets()[0];
    DriveApp.getFileById(book.getId()).moveTo(folder);
    s.appendRow(HEAD);
    s.setFrozenRows(1);
    s.getRange('C2:C').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList([WAIT, YES, NO], true).build());
    p.setProperties({ FOLDER: folder.getId(), SHEET: book.getId() });
  }
  const has = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction());
  if (has.indexOf('onReview') < 0) ScriptApp.newTrigger('onReview').forSpreadsheet(p.getProperty('SHEET')).onEdit().create();
  if (has.indexOf('tidy') < 0) ScriptApp.newTrigger('tidy').timeBased().everyDays(1).atHour(3).create();
  Logger.log('খাতা: ' + SpreadsheetApp.openById(p.getProperty('SHEET')).getUrl());
}

const prop = k => PropertiesService.getScriptProperties().getProperty(k);
const sheet = () => SpreadsheetApp.openById(prop('SHEET')).getSheets()[0];
const rows = () => sheet().getDataRange().getValues().slice(1);
const reply = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const clip = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
// a cell that starts like a formula must stay text
const cell = v => /^[=+\-@\t\r]/.test(v) ? "'" + v : v;

function doPost(e) {
  try { return reply(take(JSON.parse(e.postData.contents))); }
  catch (x) { console.error(x); return reply({ error: 'server_error' }); }
}

function take(d) {
  if (!d || KINDS.indexOf(d.kind) < 0) return { error: 'bad_request' };
  if (d.adult !== true) return { error: 'must_agree' };
  const text = clip(d.text, 5000), spoken = SPOKEN.indexOf(d.kind) >= 0;
  let blob = null;
  if (d.audio) {
    const type = clip(d.type, 80).split(';')[0];
    if (!spoken || !AUDIO[type]) return { error: 'bad_file' };
    if (String(d.audio).length > MAX_AUDIO * 4 / 3 + 4) return { error: 'too_big' };
    blob = Utilities.newBlob(Utilities.base64Decode(String(d.audio)), type);
  }
  if (!text && !blob) return { error: 'empty' };
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { error: 'busy' };
  try {
    const p = PropertiesService.getScriptProperties(), day = Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd');
    const [d0, n0] = (p.getProperty('COUNT') || '').split(' '), n = d0 === day ? Number(n0) : 0;
    if (n >= PER_DAY) return { error: 'full_today' };
    if (blob && DriveApp.getStorageLimit() - DriveApp.getStorageUsed() < KEEP_FREE) return { error: 'full' };
    const id = Utilities.getUuid().replace(/-/g, '').slice(0, 12);
    let file = null;
    if (blob) file = DriveApp.getFolderById(prop('FOLDER')).createFile(blob.setName(d.kind + '-' + id + '.' + AUDIO[blob.getContentType()]));
    sheet().appendRow([id, new Date(), WAIT, d.kind, spoken ? clip(d.line, 300) : '', text, clip(d.place, 80), clip(d.name, 60), 'হ্যাঁ', file ? file.getUrl() : '', file ? file.getId() : '']
      .map(v => typeof v === 'string' ? cell(v) : v));
    p.setProperty('COUNT', day + ' ' + (n + 1));
    return { ok: true, id: id };
  } finally { lock.releaseLock(); }
}

// Only approved rows can be read from outside, and never the file id or its Drive address.
function doGet(e) {
  try {
    const q = (e && e.parameter) || {}, ok = rows().filter(r => r[COL.state] === YES);
    if (q.a === 'list') return reply({
      total: ok.length,
      items: ok.slice(-100).reverse().map(r => ({
        id: String(r[COL.id]), at: new Date(r[COL.at]).toISOString(), kind: r[COL.kind], line: String(r[COL.line]), text: String(r[COL.text]),
        place: String(r[COL.place]), name: String(r[COL.name]), audio: !!r[COL.file]
      }))
    });
    if (q.a === 'audio') {
      const r = ok.find(r => String(r[COL.id]) === q.id && r[COL.file]);
      if (!r) return reply({ error: 'not_found' });
      const b = DriveApp.getFileById(r[COL.file]).getBlob();
      return reply({ type: b.getContentType(), audio: Utilities.base64Encode(b.getBytes()) });
    }
    return reply({ geeti: 1 });
  } catch (x) { console.error(x); return reply({ error: 'server_error' }); }
}

// Puts one recording where its state says: approved ones in the open folder, named for credit; the rest back in the private one.
function place(r) {
  if (!r[COL.file]) return;
  const f = DriveApp.getFileById(r[COL.file]), to = r[COL.state] === YES ? OPEN_FOLDER : prop('FOLDER'), at = f.getParents();
  if (at.hasNext() && at.next().getId() === to) return;
  if (to === OPEN_FOLDER) f.setName([r[COL.name] || 'নাম জানাননি', r[COL.place], r[COL.line]].filter(Boolean).join(' - ').slice(0, 150) + '.' + f.getName().split('.').pop());
  f.moveTo(DriveApp.getFolderById(to));
}

// Runs when someone changes the sheet by hand.
function onReview(e) {
  const a = e.range.getRow(), b = e.range.getLastRow();
  rows().forEach((r, i) => { if (i + 2 >= a && i + 2 <= b) place(r); });
}

// Every night: whatever was turned down loses its recording, name, area and words, and any move that was missed is made.
function tidy() {
  const s = sheet();
  rows().forEach((r, i) => {
    try {
      if (r[COL.state] !== NO) return place(r);
      if (!(r[COL.file] || r[COL.name] || r[COL.text] || r[COL.place])) return;
      if (r[COL.file]) DriveApp.getFileById(r[COL.file]).setTrashed(true);
      s.getRange(i + 2, COL.text + 1, 1, 3).clearContent();
      s.getRange(i + 2, COL.link + 1, 1, 2).clearContent();
    } catch (x) { console.error(x); }
  });
}
