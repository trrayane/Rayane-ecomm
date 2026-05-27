// Shared inline-style helpers used across multiple components.

export const crumbBtn = {
  background: 'transparent',
  border: 'none',
  color: 'var(--fg-mute)',
  padding: 0,
  cursor: 'pointer',
  fontFamily: 'inherit',
  fontSize: 'inherit',
  letterSpacing: 'inherit',
  fontWeight: 'inherit',
};

export const crumbSep = { margin: '0 8px', opacity: 0.5 };

export const qtyBtn = {
  background: 'transparent',
  border: 'none',
  color: 'var(--fg)',
  width: 40,
  height: 48,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

export const qtyMini = {
  background: 'transparent',
  border: 'none',
  color: 'var(--fg)',
  width: 26,
  height: 26,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

export const badgeStyle = (bg, fg) => ({
  background: bg,
  color: fg,
  fontSize: 11,
  padding: '3px 9px',
  fontWeight: 500,
  borderRadius: 4,
});

export function pillBtn(variant) {
  if (variant === 'solid') {
    return {
      background: 'var(--accent)',
      color: 'var(--accent-fg)',
      border: 'none',
      padding: '9px 16px',
      fontSize: 13,
      cursor: 'pointer',
      fontWeight: 600,
      borderRadius: 6,
    };
  }
  return {
    background: 'var(--surface)',
    color: 'var(--fg)',
    border: '1px solid var(--line-strong)',
    padding: '9px 16px',
    fontSize: 13,
    cursor: 'pointer',
    fontWeight: 500,
    borderRadius: 6,
  };
}

export function navBtn(active = false) {
  return {
    background: 'transparent',
    border: 'none',
    color: active ? 'var(--accent)' : 'var(--fg)',
    fontFamily: 'inherit',
    fontSize: 'inherit',
    fontWeight: active ? 600 : 500,
    padding: '8px 0',
    cursor: 'pointer',
    position: 'relative',
    borderBottom: active ? '2px solid var(--accent)' : '2px solid transparent',
    marginBottom: -2,
    transition: 'color .15s',
  };
}

export function iconBtn() {
  return {
    background: 'transparent',
    border: '1px solid var(--line)',
    color: 'var(--fg)',
    width: 38,
    height: 38,
    padding: 0,
    cursor: 'pointer',
    borderRadius: 8,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background .2s, border-color .2s',
  };
}
