export function Marquee({ items }) {
  return (
    <div
      style={{
        background: 'var(--bg-soft)',
        color: 'var(--fg)',
        padding: '14px 0',
        overflow: 'hidden',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div className="marquee-track" style={{ fontSize: 13, whiteSpace: 'nowrap', fontWeight: 500 }}>
        {[...items, ...items, ...items, ...items].map((it, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: '2.4rem' }}>
            {it} <span style={{ color: 'var(--accent)', opacity: 0.7 }}>•</span>
          </span>
        ))}
      </div>
    </div>
  );
}
