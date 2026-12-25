# Google Sheets Setup (`Code.gs`)

This Apps Script collects all submissions and consent-based visitor analytics into **4 separate tabs** in a single Google Sheet:

1. **`Speakers`** — Talk & workshop proposals
2. **`Venue Partners`** — Venue offers in Amravati
3. **`Volunteers`** — Volunteer & event support signups
4. **`Visitors`** — Anonymous unique visitors, platform/source, UTMs, device, OS, browser, screen, language, timezone, and privacy acceptance timestamp *(only recorded after a visitor clicks **Accept**)*

## 5-Minute Deployment Steps

1. Create a new Google Sheet (e.g. **IBM UG Amravati — Community Data**).
2. Go to **Extensions → Apps Script**.
3. Replace any starter code with the full contents of [`Code.gs`](./Code.gs) and save (`Ctrl+S`).
4. In the top toolbar, pick **`setupSheets`** and click **Run** once to create all 4 styled tabs and approve permissions.
5. Click **Deploy → New deployment**:
   - Select type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Copy the generated Web App URL (ends with `/exec`).
7. Connect it to the website using either option:
   - **Recommended (for GitHub Pages):** In GitHub → **Settings → Secrets and variables → Actions → New repository secret**, add:
     - Name: `VITE_GOOGLE_SCRIPT_URL`
     - Value: `https://script.google.com/macros/s/YOUR_ID/exec`
     Then re-run **Deploy to GitHub Pages** (or push to `main`).
   - **Direct / Local:** Set `GOOGLE_SCRIPT_URL` inside `src/config/tracking.ts`.

## Viewing Summary Counts

Open your deployed Web App URL directly in a browser (`GET`) to see live JSON counts for speakers, venue partners, volunteers, total visits, unique visitors, and unique visitors grouped by platform.

