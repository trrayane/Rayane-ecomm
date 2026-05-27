import { Placeholder } from './Placeholder.jsx';
import { formatPrice } from '../data.js';

export function ListRow({ product, onOpen, onQuickView }) {
  return (
    <div
      onClick={onOpen}
      style={{
        display: 'grid',
        gridTemplateColumns: '140px 1fr auto',
        gap: 24,
        padding: '20px 0',
        borderBottom: '1px solid var(--line)',
        cursor: 'pointer',
        alignItems: 'center',
      }}
    >
      <div style={{ border: '1px solid var(--line)' }}>
        <Placeholder product={product} ratio="4/5" />
      </div>
      <div>
        <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{product.tagline}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, marginTop: 4, letterSpacing: '-0.01em' }}>
          {product.name}
        </div>
        <p style={{ margin: '8px 0 10px', color: 'var(--fg-mute)', fontSize: 13, maxWidth: 560, lineHeight: 1.6 }}>{product.desc}</p>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {product.chips?.slice(0, 4).map((ch) => (
            <span key={ch} style={{ fontSize: 11, padding: '3px 9px', background: 'var(--chip-bg)', color: 'var(--fg-mute)', borderRadius: 12 }}>
              {ch}
            </span>
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontSize: 18, color: 'var(--fg)', fontWeight: 700 }}>{formatPrice(product.price)}</div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          style={{
            marginTop: 12,
            background: 'transparent',
            border: '1px solid var(--line-strong)',
            color: 'var(--fg)',
            padding: '8px 14px',
            fontSize: 13,
            cursor: 'pointer',
            borderRadius: 6,
          }}
        >
          Aperçu
        </button>
      </div>
    </div>
  );
}
