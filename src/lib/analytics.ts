import { GOOGLE_SCRIPT_URL } from '../config/tracking';

export type ConsentChoice = 'accepted' | 'declined' | null;

const CONSENT_KEY = 'ibmugamt_privacy_consent_v1';
const VISITOR_ID_KEY = 'ibmugamt_visitor_id_v1';
const SESSION_LOGGED_KEY = 'ibmugamt_visit_logged_v1';

interface StoredConsent {
  choice: 'accepted' | 'declined';
  timestamp: string;
}

export function getConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed.choice === 'accepted' || parsed.choice === 'declined') {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: 'accepted' | 'declined'): StoredConsent {
  const record: StoredConsent = {
    choice,
    timestamp: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
    if (choice === 'declined') {
      window.localStorage.removeItem(VISITOR_ID_KEY);
      window.sessionStorage.removeItem(SESSION_LOGGED_KEY);
    }
  } catch {
    // Ignore storage errors (private browsing)
  }
  return record;
}

export function isSheetsConfigured(): boolean {
  return GOOGLE_SCRIPT_URL.length > 0;
}

function getOrCreateVisitorId(): string {
  try {
    const existing = window.localStorage.getItem(VISITOR_ID_KEY);
    if (existing) return existing;
    const fresh =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(VISITOR_ID_KEY, fresh);
    return fresh;
  } catch {
    return `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

function detectPlatform(referrer: string, utmSource: string): string {
  const src = (utmSource || referrer || '').toLowerCase();
  if (!src) return 'Direct';

  const rules: Array<[RegExp, string]> = [
    [/linkedin|lnkd\.in/, 'LinkedIn'],
    [/instagram|ig\.me/, 'Instagram'],
    [/whatsapp|wa\.me/, 'WhatsApp'],
    [/luma\.com|lu\.ma/, 'Luma'],
    [/community\.ibm\.com|ibm\.com/, 'IBM Community'],
    [/github\.com/, 'GitHub'],
    [/twitter\.com|x\.com|t\.co/, 'X / Twitter'],
    [/youtube\.com|youtu\.be/, 'YouTube'],
    [/facebook\.com|fb\.me|fb\.com/, 'Facebook'],
    [/telegram|t\.me/, 'Telegram'],
    [/reddit\.com/, 'Reddit'],
    [/google\./, 'Google Search'],
    [/bing\.com/, 'Bing Search'],
    [/discord/, 'Discord'],
  ];

  for (const [pattern, label] of rules) {
    if (pattern.test(src)) return label;
  }

  if (utmSource) return utmSource;

  try {
    const host = new URL(referrer).hostname.replace(/^www\./, '');
    return host || 'Direct';
  } catch {
    return 'Other';
  }
}

function detectDeviceType(): string {
  const ua = navigator.userAgent;
  if (/iPad|Tablet/i.test(ua)) return 'Tablet';
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function detectOS(): string {
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'Android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Windows NT/i.test(ua)) return 'Windows';
  if (/Mac OS X/i.test(ua)) return 'macOS';
  if (/CrOS/i.test(ua)) return 'ChromeOS';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Other';
}

function detectBrowser(): string {
  const ua = navigator.userAgent;
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/OPR\/|Opera/i.test(ua)) return 'Opera';
  if (/SamsungBrowser/i.test(ua)) return 'Samsung Internet';
  if (/Chrome\//i.test(ua)) return 'Chrome';
  if (/Firefox\//i.test(ua)) return 'Firefox';
  if (/Safari\//i.test(ua)) return 'Safari';
  return 'Other';
}

export async function submitToSheet(
  payload: Record<string, string | undefined>
): Promise<{ ok: boolean; configured: boolean; error?: string }> {
  if (!isSheetsConfigured()) {
    return { ok: false, configured: false, error: 'Google Script URL not configured yet.' };
  }

  try {
    // Use text/plain to avoid CORS preflight failures on Google Apps Script Web Apps
    const res = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    const data = (await res.json()) as { ok?: boolean; error?: string };
    if (!data.ok) {
      return { ok: false, configured: true, error: data.error || 'Submission failed.' };
    }
    return { ok: true, configured: true };
  } catch (err) {
    return {
      ok: false,
      configured: true,
      error: err instanceof Error ? err.message : 'Network error. Please try again.',
    };
  }
}

/**
 * Logs one anonymous visit per browser session ONLY after explicit privacy consent.
 */
export async function logVisitWithConsent(privacyAcceptedAt: string): Promise<void> {
  if (!isSheetsConfigured()) return;

  try {
    if (window.sessionStorage.getItem(SESSION_LOGGED_KEY) === '1') return;
    window.sessionStorage.setItem(SESSION_LOGGED_KEY, '1');
  } catch {
    // Proceed without sessionStorage guard
  }

  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get('utm_source') ?? '';
  const utmMedium = params.get('utm_medium') ?? '';
  const utmCampaign = params.get('utm_campaign') ?? '';
  const referrer = document.referrer || '';

  const payload = {
    type: 'visitor',
    visitorId: getOrCreateVisitorId(),
    platform: detectPlatform(referrer, utmSource),
    referrer: referrer || 'Direct',
    utmSource,
    utmMedium,
    utmCampaign,
    landingPath: window.location.pathname + window.location.search,
    deviceType: detectDeviceType(),
    os: detectOS(),
    browser: detectBrowser(),
    screenSize: `${window.screen.width}x${window.screen.height}`,
    language: navigator.language || '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '',
    privacyAcceptedAt,
  };

  await submitToSheet(payload);
}

