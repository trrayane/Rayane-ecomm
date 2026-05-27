import { useState } from 'react';
import { Icon } from './Icon.jsx';
import { Placeholder } from './Placeholder.jsx';
import { formatPrice } from '../data.js';
import { pillBtn } from '../lib/styles.js';

export function ProductCard({ product, onOpen, onQuickView, onAdd, compact }) {
  const [hover, setHover] = useState(false);
  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onOpen(product)}
      style={{
        background: 'var(--card-bg)',
        color: 'var(--fg)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid var(--line)',
        borderRadius: 8,
        overflow: 'hidden',
        transition: 'transform .35s ease, box-shadow .35s ease, border-color .35s',
        transform: hover ? 'translateY(-3px)' : 'none',
        boxShadow: hover ? 'var(--shadow-elev)' : 'var(--shadow-card)',
        borderColor: hover ? 'var(--line-strong)' : 'var(--line)',
      }}
    >
      <div style={{ position: 'relative', borderBottom: '1px solid var(--line)' }}>
        <Placeholder product={product} hoverShift={hover} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            padding: 14,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 8,
              opacity: hover ? 1 : 0,
              transform: hover ? 'translateY(0)' : 'translateY(8px)',
              transition: 'all .35s ease',
              pointerEvents: hover ? 'auto' : 'none',
            }}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onQuickView(product);
              }}
              style={pillBtn('outline')}
            >
              Aperçu
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAdd(product);
              }}
              style={pillBtn('solid')}
            >
              + Ajouter
            </button>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 18px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}>
          <div style={{ fontSize: 12, color: 'var(--fg-mute)' }}>{product.brand || 'Rayane'}</div>
          {product.tags?.includes('best') && (
            <div style={{ fontSize: 11, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
              <Icon name="bolt" size={11} /> Best
            </div>
          )}
        </div>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.01em' }}>
          {product.name}
        </h3>
        {!compact && product.chips && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 2 }}>
            {product.chips.slice(0, 3).map((ch) => (
              <span key={ch} style={{ fontSize: 11, padding: '2px 8px', background: 'var(--chip-bg)', color: 'var(--fg-mute)', borderRadius: 4 }}>
                {ch}
              </span>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {product.colors?.slice(0, 3).map((c, i) => (
              <span key={i} style={{ width: 12, height: 12, borderRadius: '50%', background: c, boxShadow: 'inset 0 0 0 1px var(--line-strong)' }} />
            ))}
            {product.colors?.length > 3 && (
              <span style={{ fontSize: 11, color: 'var(--fg-mute)' }}>+{product.colors.length - 3}</span>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'baseline' }}>
            {product.oldPrice && (
              <span style={{ fontSize: 13, color: 'var(--fg-dim)', textDecoration: 'line-through' }}>{formatPrice(product.oldPrice)}</span>
            )}
            <span style={{ fontSize: 15, color: 'var(--fg)', fontWeight: 700 }}>{formatPrice(product.price)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
