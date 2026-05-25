export const colors = {
  void: '#09090B',
  surface: '#111318',
  card: '#13161F',
  violet: '#7B5CFF',
  cyan: '#4FD1FF',
  teal: '#2DD4BF',
  magenta: '#E879F9',
  ready: '#34D8B4',
  strain: '#FF6B8A',
  caution: '#FFB84F',
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
  border: 'rgba(255,255,255,0.08)',
} as const;

export type ColorKey = keyof typeof colors;

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export const glows = {
  10: Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      value.startsWith('#') ? hexToRgba(value, 0.1) : value,
    ]),
  ) as Record<ColorKey, string>,
  20: Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      value.startsWith('#') ? hexToRgba(value, 0.2) : value,
    ]),
  ) as Record<ColorKey, string>,
  30: Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      value.startsWith('#') ? hexToRgba(value, 0.3) : value,
    ]),
  ) as Record<ColorKey, string>,
  50: Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      value.startsWith('#') ? hexToRgba(value, 0.5) : value,
    ]),
  ) as Record<ColorKey, string>,
  70: Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      value.startsWith('#') ? hexToRgba(value, 0.7) : value,
    ]),
  ) as Record<ColorKey, string>,
} as const;

export const spacing = {
  micro: 4,
  tight: 8,
  base: 16,
  section: 24,
  major: 32,
  huge: 48,
} as const;

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const typography = {
  label: {
    fontSize: 11,
    fontFamily: 'Inter_600SemiBold',
    letterSpacing: 1.2,
    textTransform: 'uppercase' as const,
  },
  h1: {
    fontSize: 28,
    fontFamily: 'Inter_700Bold',
    lineHeight: 34,
  },
  h2: {
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
    lineHeight: 28,
  },
  h3: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    lineHeight: 24,
  },
  metric: {
    fontSize: 40,
    fontFamily: 'Inter_700Bold',
    lineHeight: 48,
    letterSpacing: -1,
  },
  metricSm: {
    fontSize: 24,
    fontFamily: 'Inter_700Bold',
    lineHeight: 32,
    letterSpacing: -0.5,
  },
  body: {
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    lineHeight: 24,
  },
  bodyMedium: {
    fontSize: 14,
    fontFamily: 'Inter_500Medium',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    lineHeight: 16,
  },
} as const;
