import { useState, useRef, useEffect } from 'react';
import { Icon } from './Icon.jsx';

export function Dropdown({ value, options, onChange, label, width = 180 }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = options.find((o) => o.value === value) || options[0];

  return (
    <div ref={ref} style={{ position: 'relative', width }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          background: 'var(--surface)',
          color: 'var(--fg)',
          border: '1px solid var(--line-strong)',
          padding: '8px 12px',
          fontSize: 13,
          cursor: 'pointer',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          textAlign: 'left',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--fg)' }}>
          {label && <span style={{ color: 'var(--fg-mute)', fontWeight: 500 }}>{label}</span>}
          <span style={{ fontWeight: 500 }}>{current.label}</span>
        </span>
        <span style={{ fontSize: 10, color: 'var(--fg-mute)', transform: open ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform .15s' }}>
          ▾
        </span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            right: 0,
            minWidth: '100%',
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            borderRadius: 8,
            boxShadow: 'var(--shadow-elev)',
            padding: 4,
            zIndex: 60,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {options.map((o) => {
            const active = o.value === value;
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                style={{
                  background: active ? 'var(--bg-soft)' : 'transparent',
                  border: 'none',
                  color: active ? 'var(--accent)' : 'var(--fg)',
                  padding: '8px 12px',
                  fontSize: 13,
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderRadius: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontWeight: active ? 600 : 500,
                  width: '100%',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.background = 'var(--bg-soft)';
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.background = 'transparent';
                }}
              >
                {o.label}
                {active && <Icon name="check" size={13} stroke={2.2} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
