import nativewindPreset from 'nativewind/preset';

export default {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [nativewindPreset],
  theme: {
    extend: {
      colors: {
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
        'text-primary': '#F8FAFC',
        'text-secondary': '#94A3B8',
        'text-muted': '#64748B',
        'glass-border': 'rgba(255,255,255,0.08)',
      },
      spacing: {
        micro: 4,
        tight: 8,
        base: 16,
        section: 24,
        major: 32,
      },
      borderRadius: {
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
        full: 9999,
      },
    },
  },
  plugins: [],
};
