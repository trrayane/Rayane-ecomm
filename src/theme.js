// Theme system — light/dark mode + 3 accent colors

export const ACCENTS = {
  blue: {
    label: 'Cobalt',
    light: { accent:'#2461ff', accentSoft:'#dbe7ff', accentFg:'#ffffff' },
    dark:  { accent:'#5a8dff', accentSoft:'#162546', accentFg:'#0a0d12' },
  },
  orange: {
    label: 'Plasma',
    light: { accent:'#f04e23', accentSoft:'#ffe1d6', accentFg:'#ffffff' },
    dark:  { accent:'#ff7a52', accentSoft:'#3a1a10', accentFg:'#0a0d12' },
  },
  green: {
    label: 'Matrix',
    light: { accent:'#0a9d63', accentSoft:'#cdf2dc', accentFg:'#ffffff' },
    dark:  { accent:'#34d399', accentSoft:'#0b2a1f', accentFg:'#0a0d12' },
  },
};

export const MODES = {
  light: {
    '--bg':         '#f5f6f8',
    '--bg-soft':    '#eceef2',
    '--surface':    '#ffffff',
    '--surface-2':  '#f9fafc',
    '--surface-inv':'#0c0f15',
    '--fg':         '#0c0f15',
    '--fg-mute':    '#54606e',
    '--fg-dim':     '#8a93a1',
    '--fg-inv':     '#ffffff',
    '--line':       '#e1e5ec',
    '--line-strong':'#cdd3dc',
    '--card-bg':    '#ffffff',
    '--chip-bg':    '#eef1f6',
    '--input-bg':   '#ffffff',
    '--shadow-card':'0 1px 0 rgba(15,20,30,0.04), 0 8px 24px -8px rgba(15,20,30,0.08)',
    '--shadow-elev':'0 1px 2px rgba(15,20,30,0.06), 0 12px 36px -8px rgba(15,20,30,0.16)',
    '--grid-line':  'rgba(15,20,30,0.06)',
    '--scrim':      'rgba(15,20,30,0.55)',
  },
  dark: {
    '--bg':         '#0a0d12',
    '--bg-soft':    '#0e1219',
    '--surface':    '#131820',
    '--surface-2':  '#181e28',
    '--surface-inv':'#ffffff',
    '--fg':         '#eef1f6',
    '--fg-mute':    '#8b95a6',
    '--fg-dim':     '#5e6675',
    '--fg-inv':     '#0c0f15',
    '--line':       '#1d242f',
    '--line-strong':'#2a3340',
    '--card-bg':    '#131820',
    '--chip-bg':    '#1c232e',
    '--input-bg':   '#0e1219',
    '--shadow-card':'0 1px 0 rgba(255,255,255,0.02), 0 12px 32px -10px rgba(0,0,0,0.6)',
    '--shadow-elev':'0 1px 2px rgba(0,0,0,0.4), 0 16px 48px -10px rgba(0,0,0,0.7)',
    '--grid-line':  'rgba(255,255,255,0.05)',
    '--scrim':      'rgba(5,8,12,0.7)',
  },
};

export function applyTheme({ mode = 'dark', accent = 'blue' } = {}) {
  const root = document.documentElement;
  const m = MODES[mode] || MODES.dark;
  const a = ACCENTS[accent] || ACCENTS.blue;
  const ac = mode === 'light' ? a.light : a.dark;
  Object.entries(m).forEach(([k, v]) => root.style.setProperty(k, v));
  Object.entries(ac).forEach(([k, v]) =>
    root.style.setProperty('--' + k.replace(/[A-Z]/g, (x) => '-' + x.toLowerCase()), v)
  );
  root.dataset.mode = mode;
  root.dataset.accent = accent;
  root.style.colorScheme = mode;
}
