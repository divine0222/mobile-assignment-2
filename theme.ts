import { Platform, type TextStyle } from 'react-native';

/**
 * Design tokens for the whole app — the single place a value is written down.
 * Components read `theme.*` so a colour, spacing step, radius, size or type style
 * is changed once here instead of hunted through StyleSheets.
 *
 * Tokens are named by *role*, not by the component that happens to use them.
 */

export const colors = {
  /** Page backgrounds. */
  background: '#08090b',
  backgroundAlt: '#0b1020',

  /** Surfaces, dark to light. */
  surface: '#16241d',
  surfaceAlt: '#182036',
  surfaceRaised: '#141a2d',

  /** Borders. */
  border: 'rgba(255, 255, 255, 0.08)',
  borderAccent: 'rgba(128, 190, 155, 0.22)',
  borderStrong: '#232c44',

  /** Text. */
  text: '#ffffff',
  textSoft: '#c8cfe6',
  textMuted: '#8b93ad',
  textDisabled: '#8a8f92',

  /** Accents: green (energy/invest) and blue (app chrome). */
  primary: '#9fe0b0',
  secondary: '#7c9cff',
  primarySurface: 'rgba(120, 190, 150, 0.14)',
  primaryBorder: 'rgba(120, 190, 150, 0.28)',

  /** Neutral pill / handle. */
  handle: 'rgba(255, 255, 255, 0.85)',

  /** Warm accent + the glyph drawn on it. */
  warm: 'rgba(186, 168, 130, 0.92)',
  onWarm: '#2a2822',
} as const;

/** Spacing ramp: 2px steps from 4 to 16, then 4px steps. */
export const space = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  '2xl': 14,
  '3xl': 16,
  '4xl': 20,
  '5xl': 24,
  '6xl': 32,
} as const;

export const radius = {
  xs: 2,
  sm: 8,
  md: 12,
  lg: 14,
  xl: 18,
  '2xl': 22,
  '3xl': 26,
  pill: 999,
} as const;

/** Fixed sizes, named by role (control = tappable/icon box, chip, meter, column…). */
export const size = {
  hairline: 1,
  iconXs: 16,
  iconSm: 11,
  iconMd: 20,
  iconLg: 23,
  control: 40,
  iconButton: 38,
  chip: 34,
  labelColumn: 72,
  meter: 60,
  thumb: 88,
  cardHeight: 112,
  indicatorWidth: 30,
  indicatorHeight: 3,
  handleWidth: 118,
  handleHeight: 4,
} as const;

/** Type scale, as ready-to-spread text styles. */
export const type: Record<
  'kicker' | 'display' | 'title' | 'heading' | 'amount' | 'body' | 'note' | 'caption' | 'label' | 'micro',
  TextStyle
> = {
  kicker: { fontSize: 11, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
  display: { fontSize: 30, lineHeight: 36, fontWeight: '700', letterSpacing: -0.6 },
  title: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3 },
  heading: { fontSize: 15, fontWeight: '600' },
  amount: { fontSize: 22, fontWeight: '700', letterSpacing: -0.4 },
  body: { fontSize: 13, lineHeight: 18 },
  note: { fontSize: 12, lineHeight: 18 },
  caption: { fontSize: 11, lineHeight: 16 },
  label: { fontSize: 10, fontWeight: '600' },
  /** Small meta labels: tab bars, badges. */
  micro: { fontSize: 11, fontWeight: '500' },
};

/** Font families. `mono` for token values and numbers. */
export const font = {
  mono: Platform.select({ ios: 'Menlo', default: 'monospace' }),
} as const;

export const theme = { colors, space, radius, size, type, font } as const;

export type Theme = typeof theme;
