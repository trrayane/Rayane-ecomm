import { Icon } from './Icon.jsx';

export function SectionHeader({ title, sub, link, onLink }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
      <div>
        {sub && (
          <div style={{ fontSize: 13, color: 'var(--accent)', marginBottom: 8, fontWeight: 600 }}>{sub}</div>
        )}
        <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.03em' }}>
          {title}
        </h2>
      </div>
      {link && (
        <button
          onClick={onLink}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--fg)',
            fontSize: 14,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontWeight: 600,
            cursor: 'pointer',
            borderBottom: '1px solid var(--accent)',
            paddingBottom: 3,
          }}
        >
          {link} <Icon name="arrow" size={14} />
        </button>
      )}
    </div>
  );
}
