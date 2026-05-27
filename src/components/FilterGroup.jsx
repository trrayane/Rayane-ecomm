import { useState } from 'react';

export function FilterGroup({ title, count, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ borderBottom: '1px solid var(--line)' }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          width: '100%',
          background: 'transparent',
          border: 'none',
          padding: '14px 0',
          textAlign: 'left',
          color: 'var(--fg)',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span>
          {title}
          {count > 0 && (
            <span style={{ marginLeft: 8, color: 'var(--accent)', fontSize: 11, fontWeight: 700 }}>
              {count}
            </span>
          )}
        </span>
        <span style={{ fontSize: 11, color: 'var(--fg-mute)', transition: 'transform .2s', transform: open ? 'rotate(0deg)' : 'rotate(-90deg)' }}>
          ▾
        </span>
      </button>
      {open && <div style={{ paddingBottom: 14 }}>{children}</div>}
    </div>
  );
}
