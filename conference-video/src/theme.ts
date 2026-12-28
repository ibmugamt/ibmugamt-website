import { staticFile } from 'remotion';

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_DURATION_FRAMES = 3600; // 60.0 seconds @ 60fps

export function publicAsset(path: string): string {
  const deckBase =
    typeof window !== 'undefined'
      ? (window as unknown as { __DECK_BASE__?: string }).__DECK_BASE__
      : undefined;
  if (deckBase) {
    return `${deckBase.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
  }
  return staticFile(path);
}

export const BRAND_COLORS = {
  purple: '#8a3ffc',
  purpleSoft: '#f6f2ff',
  blue: '#0f62fe',
  blueDark: '#0043ce',
  blueSoft: '#edf5ff',
  blueMid: '#d0e2ff',
  cyan: '#1192e8',
  teal: '#007d79',
  magenta: '#d02670',
  magentaSoft: '#fff0f7',
  canvas: '#ffffff',
  surface: '#f4f4f4',
  surfaceBlue: '#f5f8ff',
  border: '#e0e0e0',
  borderStrong: '#c6c6c6',
  ink: '#161616',
  inkSecondary: '#525252',
  inkMuted: '#6f6f6f',
} as const;

export const BRAND_SEGMENTS = [
  '#a56eff',
  '#0f62fe',
  '#1192e8',
  '#d02670',
] as const;

export interface SlideMeta {
  id: string;
  number: string;
  label: string;
  start: number;
  duration: number;
  settleFrame: number; // Frame where slide animations have cleanly settled for PPT Step Mode
}

export const SLIDES: readonly SlideMeta[] = [
  { id: 'spark', number: '01', label: 'The Spark', start: 0, duration: 450, settleFrame: 390 },
  { id: 'why', number: '02', label: 'Why Community', start: 450, duration: 570, settleFrame: 960 },
  { id: 'what', number: '03', label: 'What We Build', start: 1020, duration: 660, settleFrame: 1620 },
  { id: 'how', number: '04', label: 'How It Works', start: 1680, duration: 540, settleFrame: 2160 },
  { id: 'momentum', number: '05', label: 'Momentum', start: 2220, duration: 510, settleFrame: 2670 },
  { id: 'crew', number: '06', label: 'People & Action', start: 2730, duration: 450, settleFrame: 3120 },
  { id: 'finale', number: '07', label: 'Stage Open', start: 3180, duration: 420, settleFrame: 3560 },
] as const;

export const SCENES = {
  spark: SLIDES[0],
  why: SLIDES[1],
  what: SLIDES[2],
  how: SLIDES[3],
  momentum: SLIDES[4],
  crew: SLIDES[5],
  finale: SLIDES[6],
} as const;

export const CHAPTER_INFO = {
  name: 'IBM User Group Amravati',
  shortName: 'IBM UG Amravati',
  handle: '@ibmugamt',
  location: 'Amravati, Maharashtra',
  region: 'Vidarbha, India',
  coords: '20.93° N · 77.75° E',
  website: 'ibmugamt.tech',
  luma: 'luma.com/ibmugamt',
  github: 'github.com/ibmugamt',
  linkedin: 'linkedin.com/company/ibmugamt',
};

export const ORGANIZERS = [
  {
    name: 'Amit Kumar Yadav',
    role: 'Lead Organizer',
    org: 'MetaMorphoSys Technologies',
    image: 'assets/amit-kumar-yadav.jpg',
    objectPosition: '50% 14%',
    scale: 1,
    accent: BRAND_COLORS.blue,
  },
  {
    name: 'Karamveer Oberoi',
    role: 'Organizer',
    org: 'Gyanvix',
    image: 'assets/karamveer-singh-oberoi.jpg',
    objectPosition: '50% 18%',
    scale: 1.08,
    accent: BRAND_COLORS.cyan,
  },
  {
    name: 'Rutuja Ghongade',
    role: 'Organizer',
    org: 'Virtous',
    image: 'assets/rutuja-ghongade.jpg',
    objectPosition: '50% 38%',
    scale: 1.45,
    accent: BRAND_COLORS.magenta,
  },
  {
    name: 'Aditi Deshmukh',
    role: 'Organizer',
    org: 'Community Operations',
    image: 'assets/aditi-deshmukh.jpg',
    objectPosition: '50% 18%',
    scale: 1,
    accent: BRAND_COLORS.purple,
  },
] as const;
