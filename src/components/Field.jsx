export function Field({ label, val, onChange, full }) {
  return (
    <div style={{ gridColumn: full ? '1 / -1' : 'auto' }}>
      <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>{label}</div>
      <input
        value={val || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          background: 'var(--input-bg)',
          color: 'var(--fg)',
          border: '1px solid var(--line-strong)',
          padding: '12px 14px',
          fontFamily: 'var(--font-body)',
          fontSize: 14,
          outline: 'none',
          borderRadius: 6,
        }}
      />
    </div>
  );
}
