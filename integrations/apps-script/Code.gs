const HEADERS = ["ts", "kind", "score", "name", "phone", "unit_id", "budget", "timeline", "slot", "notes", "sessionId", "status", "transcript"];

function props_() {
  return PropertiesService.getScriptProperties();
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName("Leads");
  if (!sh) {
    sh = ss.insertSheet("Leads");
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function setup() {
  sheet_();
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: "bad json" });
  }
  if (!data.secret || data.secret !== props_().getProperty("SECRET")) return json_({ ok: false, error: "unauthorized" });

  const row = HEADERS.map(function (h) {
    if (h === "status") return "new";
    const v = data[h];
    return v === undefined || v === null ? "" : String(v).slice(0, 5000);
  });
  sheet_().appendRow(row);

  const owner = props_().getProperty("OWNER_EMAIL");
  const subject = (data.kind === "visit" ? "Site visit request" : "New lead") + " [" + (data.score || "") + "] " + (data.name || "");
  const body = [
    "Name: " + (data.name || ""),
    "Phone: " + (data.phone || ""),
    "Unit: " + (data.unit_id || ""),
    "Budget: " + (data.budget || ""),
    "Slot: " + (data.slot || ""),
    "Score: " + (data.score || ""),
    "",
    data.transcript || "",
  ].join("\n");
  if (owner) MailApp.sendEmail(owner, subject, body);

  if (data.kind === "visit" && data.slot) {
    const start = new Date(data.slot);
    if (!isNaN(start.getTime())) {
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      const calId = props_().getProperty("CALENDAR_ID");
      const cal = calId ? CalendarApp.getCalendarById(calId) : CalendarApp.getDefaultCalendar();
      cal.createEvent("Site visit: " + (data.name || "Buyer"), start, end, { description: body });
    }
  }
  return json_({ ok: true });
}

function doGet(e) {
  const p = e.parameter || {};
  if (!p.secret || p.secret !== props_().getProperty("SECRET")) return json_({ ok: false, error: "unauthorized" });
  const values = sheet_().getDataRange().getValues();
  const head = values.shift();
  const rows = values.map(function (r, i) {
    const o = { row: i + 2 };
    head.forEach(function (h, j) {
      o[h] = r[j] instanceof Date ? r[j].toISOString() : r[j];
    });
    return o;
  });
  return json_({ ok: true, rows: rows });
}
