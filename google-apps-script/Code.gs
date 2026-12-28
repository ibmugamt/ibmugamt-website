/**
 * IBM User Group Amravati — Google Sheets Backend (Code.gs)
 * -------------------------------------------------------------------------
 * Creates 4 separate tabs automatically inside your Google Sheet:
 *   1. Speakers        — Speaker talk & workshop submissions
 *   2. Venue Partners  — Venue support offers in Amravati
 *   3. Volunteers      — Volunteer & community support signups
 *   4. Visitors        — Consent-based unique visitor & platform analytics
 *
 * SETUP (5 minutes):
 *   1. Create a new Google Sheet (e.g. "IBM UG Amravati — Data").
 *   2. Open Extensions -> Apps Script, delete any default code, and paste this file.
 *   3. Run `setupSheets()` once (top toolbar -> select `setupSheets` -> Run) to create
 *      all 4 tabs with styled headers and approve permissions.
 *   4. Click Deploy -> New deployment -> Select type: Web app:
 *        - Description: IBM UG Amravati Website API
 *        - Execute as: Me
 *        - Who has access: Anyone
 *   5. Copy the Web app URL (ends with `/exec`) and paste it into:
 *        - `src/config/tracking.ts` (for quick local/direct setup), OR
 *        - GitHub repo Secret `VITE_GOOGLE_SCRIPT_URL` (recommended).
 *
 * SECURITY NOTES:
 *   - Cell values starting with =, +, -, @, \t, or \r are escaped to prevent formula injection.
 *   - Visitor tracking only fires AFTER a visitor accepts the website Privacy Policy banner.
 *   - Do NOT store passwords or sensitive personal IDs in this sheet.
 */

const SHEETS = {
  speaker: {
    name: 'Speakers',
    tabColor: '#0f62fe',
    headers: [
      'Submitted At',
      'Name',
      'Email',
      'Phone',
      'LinkedIn / Profile',
      'Organization / Role',
      'Talk Topic',
      'Session Format',
      'Experience Level',
      'Talk Summary',
      'Speaker Bio',
      'AV / Technical Needs',
      'Availability / Notes',
      'Terms Accepted',
      'Terms Accepted At',
      'Source URL',
    ],
  },
  venue: {
    name: 'Venue Partners',
    tabColor: '#6929c4',
    headers: [
      'Submitted At',
      'Contact Name',
      'Email',
      'Phone',
      'Organization / LinkedIn',
      'Venue Name',
      'Area / Address in Amravati',
      'Seating Capacity',
      'Facilities Available',
      'Availability / Notes',
      'Terms Accepted',
      'Terms Accepted At',
      'Source URL',
    ],
  },
  volunteer: {
    name: 'Volunteers',
    tabColor: '#9f1853',
    headers: [
      'Submitted At',
      'Name',
      'Email',
      'Phone',
      'LinkedIn / GitHub',
      'Preferred Role / Support',
      'Prior Experience',
      'Availability / Notes',
      'Terms Accepted',
      'Terms Accepted At',
      'Source URL',
    ],
  },
  visitor: {
    name: 'Visitors',
    tabColor: '#198038',
    headers: [
      'Timestamp',
      'Visitor ID',
      'Is Unique',
      'Platform / Source',
      'Referrer URL',
      'UTM Source',
      'UTM Medium',
      'UTM Campaign',
      'Landing Page',
      'Device Type',
      'Operating System',
      'Browser',
      'Screen Size',
      'Language',
      'Timezone',
      'Privacy Accepted At',
    ],
  },
};

/**
 * Run once manually from the Apps Script editor to initialize all 4 tabs.
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEETS).forEach(function (key) {
    getOrCreateSheet_(ss, SHEETS[key]);
  });
}

/**
 * Health check & summary stats endpoint (GET /exec).
 */
function doGet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const visitorSheet = getOrCreateSheet_(ss, SHEETS.visitor);
  const speakerSheet = getOrCreateSheet_(ss, SHEETS.speaker);
  const venueSheet = getOrCreateSheet_(ss, SHEETS.venue);
  const volunteerSheet = getOrCreateSheet_(ss, SHEETS.volunteer);

  const visitorLastRow = visitorSheet.getLastRow();
  let uniqueVisitors = 0;
  const platformCounts = {};

  if (visitorLastRow > 1) {
    const rows = visitorSheet.getRange(2, 1, visitorLastRow - 1, 4).getValues();
    rows.forEach(function (row) {
      const isUnique = String(row[2]).toLowerCase() === 'yes';
      const platform = String(row[3] || 'Direct');
      if (isUnique) {
        uniqueVisitors += 1;
        platformCounts[platform] = (platformCounts[platform] || 0) + 1;
      }
    });
  }

  return jsonResponse_({
    ok: true,
    service: 'IBM UG Amravati Sheets API',
    counts: {
      speakers: Math.max(0, speakerSheet.getLastRow() - 1),
      venuePartners: Math.max(0, venueSheet.getLastRow() - 1),
      volunteers: Math.max(0, volunteerSheet.getLastRow() - 1),
      totalVisits: Math.max(0, visitorLastRow - 1),
      uniqueVisitors: uniqueVisitors,
    },
    uniqueByPlatform: platformCounts,
  });
}

/**
 * Handles POST requests sent as text/plain JSON from the static React website.
 * Payload shape: { type: 'speaker' | 'venue' | 'volunteer' | 'visitor', ...fields }
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'Missing request body' });
    }

    const payload = JSON.parse(e.postData.contents);
    const type = String(payload.type || '').toLowerCase();
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss z');

    if (type === 'speaker') {
      if (!hasText_(payload.name) || !hasText_(payload.email) || !hasText_(payload.topic)) {
        return jsonResponse_({ ok: false, error: 'Name, email, and talk topic are required.' });
      }
      if (String(payload.termsAccepted || '').toLowerCase() !== 'yes') {
        return jsonResponse_({
          ok: false,
          error: 'You must agree to the Speaker Terms & Conditions before submitting.',
        });
      }
      const sheet = getOrCreateSheet_(ss, SHEETS.speaker);
      sheet.appendRow([
        now,
        safe_(payload.name),
        safe_(payload.email),
        safe_(payload.phone),
        safe_(payload.profileUrl),
        safe_(payload.organization),
        safe_(payload.topic),
        safe_(payload.format),
        safe_(payload.experienceLevel),
        safe_(payload.summary),
        safe_(payload.bio),
        safe_(payload.avRequirements),
        safe_(payload.notes),
        safe_(payload.termsAccepted),
        safe_(payload.termsAcceptedAt),
        safe_(payload.sourceUrl),
      ]);
      return jsonResponse_({ ok: true, sheet: SHEETS.speaker.name });
    }

    if (type === 'venue') {
      if (!hasText_(payload.name) || !hasText_(payload.email) || !hasText_(payload.venueName)) {
        return jsonResponse_({ ok: false, error: 'Contact name, email, and venue name are required.' });
      }
      if (String(payload.termsAccepted || '').toLowerCase() !== 'yes') {
        return jsonResponse_({
          ok: false,
          error: 'You must agree to the Venue Partner Terms & Conditions before submitting.',
        });
      }
      const sheet = getOrCreateSheet_(ss, SHEETS.venue);
      sheet.appendRow([
        now,
        safe_(payload.name),
        safe_(payload.email),
        safe_(payload.phone),
        safe_(payload.organization),
        safe_(payload.venueName),
        safe_(payload.address),
        safe_(payload.capacity),
        safe_(payload.facilities),
        safe_(payload.notes),
        safe_(payload.termsAccepted),
        safe_(payload.termsAcceptedAt),
        safe_(payload.sourceUrl),
      ]);
      return jsonResponse_({ ok: true, sheet: SHEETS.venue.name });
    }

    if (type === 'volunteer') {
      if (!hasText_(payload.name) || !hasText_(payload.email) || !hasText_(payload.role)) {
        return jsonResponse_({ ok: false, error: 'Name, email, and preferred role are required.' });
      }
      if (String(payload.termsAccepted || '').toLowerCase() !== 'yes') {
        return jsonResponse_({
          ok: false,
          error: 'You must agree to the Volunteer & Support Terms before submitting.',
        });
      }
      const sheet = getOrCreateSheet_(ss, SHEETS.volunteer);
      sheet.appendRow([
        now,
        safe_(payload.name),
        safe_(payload.email),
        safe_(payload.phone),
        safe_(payload.profileUrl),
        safe_(payload.role),
        safe_(payload.experience),
        safe_(payload.notes),
        safe_(payload.termsAccepted),
        safe_(payload.termsAcceptedAt),
        safe_(payload.sourceUrl),
      ]);
      return jsonResponse_({ ok: true, sheet: SHEETS.volunteer.name });
    }

    if (type === 'visitor') {
      // Enforce explicit consent on server side too
      if (!payload.privacyAcceptedAt || !hasText_(payload.visitorId)) {
        return jsonResponse_({ ok: false, error: 'Privacy consent and visitorId are required.' });
      }

      const sheet = getOrCreateSheet_(ss, SHEETS.visitor);
      const visitorId = String(payload.visitorId).trim();
      const isUnique = isUniqueVisitor_(sheet, visitorId);

      sheet.appendRow([
        now,
        safe_(visitorId),
        isUnique ? 'Yes' : 'No',
        safe_(payload.platform || 'Direct'),
        safe_(payload.referrer),
        safe_(payload.utmSource),
        safe_(payload.utmMedium),
        safe_(payload.utmCampaign),
        safe_(payload.landingPath),
        safe_(payload.deviceType),
        safe_(payload.os),
        safe_(payload.browser),
        safe_(payload.screenSize),
        safe_(payload.language),
        safe_(payload.timezone),
        safe_(payload.privacyAcceptedAt),
      ]);

      return jsonResponse_({ ok: true, sheet: SHEETS.visitor.name, isUnique: isUnique });
    }

    return jsonResponse_({ ok: false, error: 'Unknown submission type: ' + type });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err && err.message ? err.message : err) });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Checks whether a visitorId already exists in column B of the Visitors sheet.
 */
function isUniqueVisitor_(sheet, visitorId) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return true;
  const ids = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (String(ids[i][0]).trim() === visitorId) {
      return false;
    }
  }
  return true;
}

/**
 * Gets or creates a sheet tab with styled header row and frozen first row.
 */
function getOrCreateSheet_(ss, config) {
  let sheet = ss.getSheetByName(config.name);
  if (!sheet) {
    sheet = ss.insertSheet(config.name);
  }

  if (sheet.getLastRow() === 0) {
    const headerRange = sheet.getRange(1, 1, 1, config.headers.length);
    headerRange.setValues([config.headers]);
    headerRange
      .setFontWeight('bold')
      .setFontColor('#ffffff')
      .setBackground('#161616')
      .setHorizontalAlignment('left')
      .setVerticalAlignment('middle');
    sheet.setRowHeight(1, 34);
    sheet.setFrozenRows(1);
    sheet.setTabColor(config.tabColor);
    for (var col = 1; col <= config.headers.length; col++) {
      sheet.setColumnWidth(col, col === 1 ? 185 : 175);
    }
  }

  return sheet;
}

/**
 * Escapes leading characters that Google Sheets would interpret as formulas.
 */
function safe_(value) {
  if (value === null || value === undefined) return '';
  const str = String(value).trim().slice(0, 2000);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function hasText_(value) {
  return value !== null && value !== undefined && String(value).trim().length > 0;
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

