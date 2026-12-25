// Google Apps Script Web App URL (ends with `/exec`).
// Recommended: set repository secret `VITE_GOOGLE_SCRIPT_URL` in GitHub Actions,
// or paste your deployed URL below as the fallback.
export const GOOGLE_SCRIPT_URL = (
  import.meta.env.VITE_GOOGLE_SCRIPT_URL ?? ''
).trim();

