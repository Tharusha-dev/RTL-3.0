/**
 * Road to Legacy 3.0 — Delegate Registration Google Apps Script
 *
 * Setup instructions:
 * 1. Create a new Google Sheet (or open an existing one).
 * 2. Open Extensions -> Apps Script, replace Code.gs with this file, and save.
 * 3. Select `setupSheet` in the function dropdown and click Run (grant permissions).
 * 4. Select `testEmail` in the function dropdown and click Run to send a test email
 *    to tharushamjayasooriya@gmail.com.
 * 5. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 *    Copy the Web App URL and set GOOGLE_SCRIPT_URL in your website's .env.local / Vercel env.
 *
 * Updating an existing deployment (keeps the same Web App URL):
 * 1. Replace Code.gs with this file and save.
 * 2. Run `setupSheet` once. It adds the "Ambassador Code" column and the "Ambassadors" tab;
 *    existing registrations are left as they are.
 * 3. Deploy -> Manage deployments -> Edit (pencil) -> Version: New version -> Deploy.
 *
 * Ambassadors: the "Ambassadors" tab is the live list of accepted codes. To add one, add a row
 * with the code and name, then run `setupSheet` to fill in its referral count formula.
 * The website accepts codes shaped like RTL001 or IEEESB0001.
 */

const SHEET_NAME = "Registrations";
const TEST_EMAIL_RECIPIENT = "tharushamjayasooriya@gmail.com";
const EMAIL_SUBJECT = "Registration Confirmed — Road to Legacy 3.0";
const SENDER_NAME = "Road to Legacy 3.0";

const HEADERS = [
  "Timestamp",
  "Full Name",
  "First Name",
  "NIC",
  "Contact Number",
  "Email",
  "University",
  "Faculty",
  "Department or Degree",
  "Year of Study",
  "Student ID Number",
  "Food Preference",
  "Email Status",
];

const AMBASSADORS_SHEET_NAME = "Ambassadors";
const AMBASSADOR_HEADERS = ["Code", "Ambassador", "Referrals"];
// Located by name rather than position, so columns added by hand to "Registrations" are never overwritten.
const AMBASSADOR_CODE_HEADER = "Ambassador Code";

// Initial contents of the "Ambassadors" tab.
const AMBASSADORS = [
  ["RTL001", "Kavithma"],
  ["RTL002", "Neluni"],
  ["RTL003", "Tharani"],
  ["RTL004", "Chamodhi"],
  ["RTL005", "Milan"],
  ["RTL006", "Dhanuka"],
  ["RTL007", "Dilitha"],
  ["RTL008", "Dinithi"],
  ["RTL009", "Imashi"],
  ["RTL010", "Kaveesha"],
  ["RTL011", "Chamathi"],
  ["RTL012", "Shehan"],
  ["RTL013", "Dilith"],
  ["RTL014", "Sashin"],
  ["RTL015", "Kishani"],
  ["RTL016", "Nishani"],
  ["IEEESB0001", "Sithum Pathirana"],
  ["IEEESB0002", "Hasini Mallawarachchi"],
  ["IEEESB0003", "Disen Sathnidu Thenuwara"],
  ["IEEESB0004", "Hashan Hirantha"],
  ["IEEESB0005", "Dulwan Nettasinghe"],
  ["IEEESB0006", "Bethmage Janodi Chamodya"],
  ["IEEESB0007", "Kavindu Malishka"],
  ["IEEESB0008", "Imashi Sandeepa"],
  ["IEEESB0009", "Gamage Menul Minthaka Perera"],
  ["IEEESB0010", "Dewmi Nimsara"],
  ["IEEESB0011", "Jayasinghe Mudiyanselage Harshi Madhushani Jayasinghe"],
  ["IEEESB0012", "K.W.Ridmi Navodya"],
  ["IEEESB0013", "Sapumohottige Amasha Kaushani sapumohotti"],
  ["IEEESB0014", "A.M.M.J.V.P.Abeygunawardhana"],
  ["IEEESB0015", "Wanshika Kaluhendiwala"],
  ["IEEESB0016", "Geemuni Anjana Kawshan De Silva"],
  ["IEEESB0017", "Mihitha Hapuarachchi"],
  ["IEEESB0018", "Arib Jibbrey"],
  ["IEEESB0019", "Nuthara Perera"],
  ["IEEESB0020", "Kavindu Ayodya"],
];

/**
 * Run this from the Apps Script editor to initialize the "Registrations" and "Ambassadors" sheets
 * with formatted headers, frozen header row, text formatting for IDs/phones, and column widths.
 * Safe to run again on a sheet that already has registrations.
 */
function setupSheet() {
  const sheet = getOrCreateSheet_();
  const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
  headerRange.setValues([HEADERS]);
  headerRange
    .setBackground("#192e50")
    .setFontColor("#f4f6fc")
    .setFontWeight("bold")
    .setVerticalAlignment("middle");

  sheet.setRowHeight(1, 36);
  sheet.setFrozenRows(1);

  // Store NIC (col 4), Contact Number (col 5), and Student ID (col 11) as plain text to keep leading zeros.
  const maxRows = Math.max(sheet.getMaxRows() - 1, 1000);
  sheet.getRange(2, 4, maxRows, 1).setNumberFormat("@");
  sheet.getRange(2, 5, maxRows, 1).setNumberFormat("@");
  sheet.getRange(2, 11, maxRows, 1).setNumberFormat("@");

  const widths = [170, 220, 140, 150, 150, 240, 240, 190, 220, 130, 160, 140, 150];
  widths.forEach(function (w, i) {
    sheet.setColumnWidth(i + 1, w);
  });

  getAmbassadorCodeColumn_(sheet);
  setupAmbassadors_();

  Logger.log("Sheets '%s' and '%s' are ready.", SHEET_NAME, AMBASSADORS_SHEET_NAME);
  return "Sheet setup complete.";
}

/**
 * Run this from the Apps Script editor to send a test confirmation email
 * to tharushamjayasooriya@gmail.com.
 */
function testEmail() {
  const htmlBody = buildConfirmationEmailHtml_("Tharusha");
  MailApp.sendEmail({
    to: TEST_EMAIL_RECIPIENT,
    subject: "[TEST] " + EMAIL_SUBJECT,
    htmlBody: htmlBody,
    name: SENDER_NAME,
  });
  Logger.log("Test email sent to %s", TEST_EMAIL_RECIPIENT);
  return "Test email sent to " + TEST_EMAIL_RECIPIENT;
}

/**
 * Health check endpoint for verifying the Web App deployment URL in a browser.
 */
function doGet() {
  return jsonResponse_({
    ok: true,
    status: "Road to Legacy 3.0 registration endpoint is active.",
  });
}

/**
 * Receives registration JSON payloads from the Next.js API route,
 * validates & saves the row to Google Sheets, and sends the confirmation HTML email.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: "Empty request payload." });
    }

    const data = JSON.parse(e.postData.contents);
    const fullName = clean_(data.fullName);
    const nic = clean_(data.nic).replace(/\s+/g, "").toUpperCase();
    const contactNumber = clean_(data.contactNumber);
    const email = clean_(data.email).toLowerCase();
    const university = clean_(data.university);
    const faculty = clean_(data.faculty);
    const departmentOrDegree = clean_(data.departmentOrDegree);
    const yearOfStudy = clean_(data.yearOfStudy);
    const studentId = clean_(data.studentId);
    const foodPreference = clean_(data.foodPreference);
    const ambassadorCode = normalizeAmbassadorCode_(data.ambassadorCode);

    const missing = [];
    if (!fullName) missing.push("Full name");
    if (!nic) missing.push("NIC");
    if (!contactNumber) missing.push("Contact Number");
    if (!email) missing.push("Email");
    if (!university) missing.push("University");
    if (!faculty) missing.push("Faculty");
    if (!departmentOrDegree) missing.push("Department or Degree");
    if (!yearOfStudy) missing.push("Year of study");
    if (!studentId) missing.push("Student ID number");
    if (!foodPreference) missing.push("Food preference");

    if (missing.length > 0) {
      return jsonResponse_({
        ok: false,
        error: "Missing required fields: " + missing.join(", "),
      });
    }

    if (!/^(?:\d{9}[VX]|(?:19|20)\d{10})$/.test(nic)) {
      return jsonResponse_({ ok: false, error: "Invalid Sri Lankan NIC format." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return jsonResponse_({ ok: false, error: "Invalid email address." });
    }
    if (!/^(?:0[1-9]\d{8}|(?:\+?94)[1-9]\d{8}|\+[1-9]\d{7,14})$/.test(contactNumber.replace(/[\s()-]/g, ""))) {
      return jsonResponse_({ ok: false, error: "Invalid contact number." });
    }
    if (foodPreference !== "Veg" && foodPreference !== "Non-Veg") {
      return jsonResponse_({ ok: false, error: "Invalid food preference." });
    }

    const sheet = getOrCreateSheet_();
    ensureHeaders_(sheet);

    if (isDuplicate_(sheet, email, nic)) {
      return jsonResponse_({
        ok: false,
        error: "A registration with this email address or NIC already exists.",
      });
    }

    if (ambassadorCode && !ambassadorExists_(ambassadorCode)) {
      return jsonResponse_({
        ok: false,
        error: "Ambassador reference number not recognised. Check it, or leave it blank.",
      });
    }
    // Resolved before the email is sent, so a sheet problem cannot follow a confirmation.
    const ambassadorColumn = getAmbassadorCodeColumn_(sheet);

    const firstName = extractFirstName_(fullName);
    let emailStatus = "Sent";

    try {
      const htmlBody = buildConfirmationEmailHtml_(firstName);
      MailApp.sendEmail({
        to: email,
        subject: EMAIL_SUBJECT,
        htmlBody: htmlBody,
        name: SENDER_NAME,
      });
    } catch (mailErr) {
      emailStatus = "Failed: " + (mailErr && mailErr.message ? mailErr.message : String(mailErr));
      Logger.log("MailApp error for %s: %s", email, emailStatus);
    }

    const rowIndex = sheet.getLastRow() + 1;
    const rowValues = [
      new Date(),
      fullName,
      firstName,
      nic,
      contactNumber,
      email,
      university,
      faculty,
      departmentOrDegree,
      yearOfStudy,
      studentId,
      foodPreference,
      emailStatus,
    ];

    // Enforce plain text on NIC, Contact Number, and Student ID cells before writing.
    sheet.getRange(rowIndex, 4).setNumberFormat("@");
    sheet.getRange(rowIndex, 5).setNumberFormat("@");
    sheet.getRange(rowIndex, 11).setNumberFormat("@");
    sheet.getRange(rowIndex, 1, 1, HEADERS.length).setValues([rowValues]);
    if (ambassadorCode) {
      sheet.getRange(rowIndex, ambassadorColumn).setValue(ambassadorCode);
    }

    return jsonResponse_({
      ok: true,
      firstName: firstName,
      emailSent: emailStatus === "Sent",
      message: "Registration received successfully.",
    });
  } catch (err) {
    Logger.log("doPost error: %s", err);
    return jsonResponse_({
      ok: false,
      error: "Unable to process registration. Please try again.",
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_ignore) {}
  }
}

function getOrCreateSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  return sheet;
}

function ensureHeaders_(sheet) {
  if (sheet.getLastRow() === 0) {
    setupSheet();
  }
}

/**
 * Returns the 1-based "Ambassador Code" column in "Registrations",
 * adding it after the last used column if it does not exist yet.
 */
function getAmbassadorCodeColumn_(sheet) {
  const lastColumn = sheet.getLastColumn();
  const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0].map(clean_);
  const index = headers.indexOf(AMBASSADOR_CODE_HEADER);
  if (index !== -1) return index + 1;

  const column = lastColumn + 1;
  if (column > sheet.getMaxColumns()) {
    sheet.insertColumnAfter(lastColumn);
  }
  sheet
    .getRange(1, column)
    .setValue(AMBASSADOR_CODE_HEADER)
    .setBackground("#192e50")
    .setFontColor("#f4f6fc")
    .setFontWeight("bold")
    .setVerticalAlignment("middle");
  sheet.setColumnWidth(column, 160);
  return column;
}

/**
 * Creates the "Ambassadors" tab, adds any AMBASSADORS missing from it, and (re)writes the
 * referral formulas. Counts are formulas over "Registrations", so deleting or correcting
 * a registration updates them automatically.
 */
function setupAmbassadors_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const registrations = getOrCreateSheet_();
  const sheet = ss.getSheetByName(AMBASSADORS_SHEET_NAME) || ss.insertSheet(AMBASSADORS_SHEET_NAME);

  sheet
    .getRange(1, 1, 1, AMBASSADOR_HEADERS.length)
    .setValues([AMBASSADOR_HEADERS])
    .setBackground("#192e50")
    .setFontColor("#f4f6fc")
    .setFontWeight("bold")
    .setVerticalAlignment("middle");
  sheet.setFrozenRows(1);
  [140, 380, 110].forEach(function (w, i) {
    sheet.setColumnWidth(i + 1, w);
  });

  const existing = getAmbassadorCodes_(sheet);
  const missing = AMBASSADORS.filter(function (row) {
    return existing.indexOf(row[0]) === -1;
  });
  if (missing.length > 0) {
    sheet.getRange(sheet.getLastRow() + 1, 1, missing.length, 2).setValues(missing);
  }

  const column = getAmbassadorCodeColumn_(registrations);
  const letter = registrations.getRange(1, column).getA1Notation().replace(/\d+/g, "");
  const formulas = getAmbassadorCodes_(sheet).map(function (code, i) {
    return [code ? "=COUNTIF('" + SHEET_NAME + "'!" + letter + ":" + letter + ",A" + (i + 2) + ")" : ""];
  });
  sheet.getRange(2, 3, formulas.length, 1).setFormulas(formulas);
}

function getAmbassadorCodes_(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  return sheet.getRange(2, 1, lastRow - 1, 1).getValues().map(function (row) {
    return normalizeAmbassadorCode_(row[0]);
  });
}

function ambassadorExists_(code) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(AMBASSADORS_SHEET_NAME)) {
    setupAmbassadors_();
  }
  return getAmbassadorCodes_(ss.getSheetByName(AMBASSADORS_SHEET_NAME)).indexOf(code) !== -1;
}

function normalizeAmbassadorCode_(val) {
  return clean_(val).replace(/[\s-]+/g, "").toUpperCase();
}

function isDuplicate_(sheet, email, nic) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  // Columns: 4 = NIC, 6 = Email
  const values = sheet.getRange(2, 4, lastRow - 1, 3).getValues();
  for (var i = 0; i < values.length; i++) {
    var existingNic = clean_(values[i][0]).toUpperCase();
    var existingEmail = clean_(values[i][2]).toLowerCase();
    if ((email && existingEmail === email) || (nic && existingNic === nic)) {
      return true;
    }
  }
  return false;
}

function clean_(val) {
  return String(val == null ? "" : val).trim();
}

function extractFirstName_(fullName) {
  const parts = clean_(fullName).split(/\s+/);
  return parts[0] || "there";
}

function escapeHtml_(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function buildConfirmationEmailHtml_(firstName) {
  const safeFirstName = escapeHtml_(firstName || "there");
  const template = [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
    '  <meta name="color-scheme" content="dark">',
    '  <title>Road to Legacy 3.0</title>',
    '</head>',
    '',
    '<body style="margin:0;padding:0;background-color:#080B16;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">',
    '',
    '  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">',
    '    Your registration for Road to Legacy 3.0 is confirmed. Welcome aboard!',
    '  </div>',
    '',
    '  <table width="100%" cellpadding="0" cellspacing="0" border="0"',
    '    style="background-color:#080B16;padding:35px 12px;">',
    '',
    '    <tr>',
    '      <td align="center">',
    '',
    '        <table width="600" cellpadding="0" cellspacing="0" border="0"',
    '          style="width:100%;max-width:600px;background-color:#101629;border-radius:16px;overflow:hidden;">',
    '',
    '          <!-- Brand Header -->',
    '          <tr>',
    '            <td align="center" style="padding:40px 25px 30px;">',
    '',
    '              <p style="margin:0;color:#829FFF;font-size:11px;letter-spacing:4px;font-weight:bold;">',
    '                IT LEGACY PRESENTS',
    '              </p>',
    '',
    '              <h1 style="margin:18px 0 0;font-size:32px;letter-spacing:2px;color:#FFFFFF;">',
    '                ROAD TO <span style="color:#829FFF;">LEGACY</span>',
    '              </h1>',
    '',
    '              <p style="margin:8px 0 0;font-size:13px;color:#91A1C5;letter-spacing:6px;">',
    '                3.0',
    '              </p>',
    '',
    '              <div style="width:45px;height:3px;background-color:#829FFF;margin:25px auto 0;"></div>',
    '',
    '            </td>',
    '          </tr>',
    '',
    '          <!-- Main Content -->',
    '          <tr>',
    '            <td style="padding:15px 40px 25px;">',
    '',
    '              <p style="margin:0 0 14px;color:#829FFF;font-size:11px;font-weight:bold;letter-spacing:2px;">',
    '                REGISTRATION CONFIRMED',
    '              </p>',
    '',
    '              <h2 style="margin:0 0 22px;font-size:32px;line-height:1.3;color:#FFFFFF;">',
    '                You\'re officially<br>',
    '                on the road!',
    '              </h2>',
    '',
    '              <p style="margin:0 0 15px;font-size:15px;line-height:1.8;color:#C3CBE0;">',
    '                Hey {{FIRST_NAME}},',
    '              </p>',
    '',
    '              <p style="margin:0 0 15px;font-size:15px;line-height:1.8;color:#C3CBE0;">',
    '                Welcome aboard! We\'re excited to have you join us for',
    '                <strong style="color:#FFFFFF;">Road to Legacy 3.0.</strong>',
    '              </p>',
    '',
    '              <p style="margin:0 0 15px;font-size:15px;line-height:1.8;color:#C3CBE0;">',
    '                Your registration has been successfully received, and',
    '                you\'re now part of a journey designed to help you explore',
    '                career opportunities, connect with industry professionals,',
    '                and discover what\'s ahead in the IT industry.',
    '              </p>',
    '',
    '              <p style="margin:0;font-size:15px;line-height:1.8;color:#C3CBE0;">',
    '                There\'s a lot coming your way, so get ready for an',
    '                exciting experience!',
    '              </p>',
    '',
    '            </td>',
    '          </tr>',
    '',
    '          <!-- WhatsApp Section -->',
    '          <tr>',
    '            <td style="padding:15px 30px 30px;">',
    '',
    '              <table width="100%" cellpadding="0" cellspacing="0" border="0"',
    '                style="background-color:#192442;border:1px solid #344A7D;border-radius:12px;">',
    '',
    '                <tr>',
    '                  <td align="center" style="padding:28px 22px;">',
    '',
    '                    <p style="margin:0 0 10px;color:#829FFF;font-size:11px;letter-spacing:2px;font-weight:bold;">',
    '                      YOUR NEXT STEP',
    '                    </p>',
    '',
    '                    <h3 style="margin:0 0 12px;color:#FFFFFF;font-size:21px;">',
    '                      Stay connected!',
    '                    </h3>',
    '',
    '                    <p style="margin:0 0 22px;color:#B8C5E4;font-size:14px;line-height:1.8;">',
    '                      Join our official delegate WhatsApp group to',
    '                      receive important announcements, event updates,',
    '                      and everything you need to know before the event.',
    '                    </p>',
    '',
    '                    <a href="https://chat.whatsapp.com/FUEnBoeTh5z7urAB4RrgyN"',
    '                      style="display:inline-block;background-color:#829FFF;color:#080B16;text-decoration:none;font-size:13px;font-weight:bold;padding:15px 28px;border-radius:6px;letter-spacing:0.5px;">',
    '                      JOIN THE WHATSAPP GROUP →',
    '                    </a>',
    '',
    '                  </td>',
    '                </tr>',
    '              </table>',
    '',
    '            </td>',
    '          </tr>',
    '',
    '          <!-- What\'s Next -->',
    '          <tr>',
    '            <td style="padding:5px 40px 35px;">',
    '',
    '              <p style="margin:0 0 12px;color:#829FFF;font-size:11px;font-weight:bold;letter-spacing:2px;">',
    '                WHAT\'S NEXT?',
    '              </p>',
    '',
    '              <h3 style="margin:0 0 14px;color:#FFFFFF;font-size:21px;">',
    '                The journey is just beginning.',
    '              </h3>',
    '',
    '              <p style="margin:0;color:#C3CBE0;font-size:14px;line-height:1.8;">',
    '                Keep an eye on your inbox and our official social media',
    '                channels for upcoming announcements, speaker reveals,',
    '                session details, and more.',
    '              </p>',
    '',
    '              <p style="margin:18px 0 0;color:#FFFFFF;font-size:15px;font-weight:bold;">',
    '                See you on the road!',
    '              </p>',
    '',
    '            </td>',
    '          </tr>',
    '',
    '          <!-- Footer -->',
    '          <tr>',
    '            <td align="center"',
    '              style="padding:28px 25px;background-color:#0B1020;border-top:1px solid #26304A;">',
    '',
    '              <p style="margin:0 0 8px;color:#FFFFFF;font-size:14px;font-weight:bold;letter-spacing:2px;">',
    '                ROAD TO LEGACY 3.0',
    '              </p>',
    '',
    '              <p style="margin:0 0 18px;color:#8995B0;font-size:12px;line-height:1.7;">',
    '                Organised by IT Legacy<br>',
    '                IEEE Student Branch of University of Sri Jayewardenepura',
    '              </p>',
    '',
    '              <p style="margin:0 0 18px;font-size:12px;">',
    '                <a href="https://rtl-3-0.vercel.app/"',
    '                  style="color:#829FFF;text-decoration:none;">Website</a>',
    '                &nbsp; | &nbsp;',
    '                <a href="https://www.instagram.com/itlegacy.team/"',
    '                  style="color:#829FFF;text-decoration:none;">Instagram</a>',
    '              </p>',
    '',
    '              <p style="margin:0;color:#68748F;font-size:11px;line-height:1.6;">',
    '                You\'re receiving this email because you registered',
    '                for Road to Legacy 3.0.',
    '              </p>',
    '',
    '              <p style="margin:12px 0 0;color:#56617A;font-size:10px;">',
    '                © 2026 Road to Legacy 3.0. All rights reserved.',
    '              </p>',
    '',
    '            </td>',
    '          </tr>',
    '',
    '        </table>',
    '',
    '      </td>',
    '    </tr>',
    '  </table>',
    '',
    '</body>',
    '</html>',
  ].join("\n");

  return template.replace(/\{\{FIRST_NAME\}\}/g, safeFirstName);
}
