export function CalloutLine({ top, left, label, sub }) {
  return (
    <div style={{ position: 'absolute', top, left, fontSize: 11, color: 'var(--fg-mute)' }}>
      <div
        style={{
          width: 5,
          height: 5,
          borderRadius: '50%',
          background: 'var(--accent)',
          border: '2px solid var(--bg-soft)',
          position: 'absolute',
          top: -2,
          left: -2,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 8,
          left: 8,
          padding: '6px 10px',
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          color: 'var(--fg)',
          whiteSpace: 'nowrap',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        {sub && (
          <div style={{ fontSize: 10, color: 'var(--fg-mute)', marginBottom: 1 }}>{sub}</div>
        )}
        <div style={{ fontWeight: 600 }}>{label}</div>
      </div>
    </div>
  );
}
