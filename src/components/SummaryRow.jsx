export function SummaryRow({ label, val, big, highlight }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}>
      <span
        style={{
          fontFamily: big ? 'var(--font-display)' : 'var(--font-body)',
          fontSize: big ? 18 : 13,
          color: big ? 'var(--fg)' : 'var(--fg-mute)',
          fontWeight: big ? 600 : 400,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontSize: big ? 20 : 14,
          color: highlight ? 'var(--accent)' : 'var(--fg)',
          fontWeight: big ? 700 : 500,
        }}
      >
        {val}
      </span>
    </div>
  );
}
