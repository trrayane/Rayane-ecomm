import { useState, useEffect } from 'react';
import { Icon } from './Icon.jsx';
import { Placeholder } from './Placeholder.jsx';
import { formatPrice } from '../data.js';
import { qtyBtn } from '../lib/styles.js';

export function QuickView({ product, onClose, onOpen, onAdd }) {
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!product) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'var(--scrim)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="fade-up"
        style={{
          background: 'var(--surface)',
          color: 'var(--fg)',
          maxWidth: 960,
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          position: 'relative',
          border: '1px solid var(--line)',
          boxShadow: 'var(--shadow-elev)',
          borderRadius: 10,
          overflow: 'hidden',
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 2,
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            color: 'var(--fg)',
            padding: 8,
            cursor: 'pointer',
            borderRadius: 8,
          }}
        >
          <Icon name="close" size={18} />
        </button>

        <div style={{ borderRight: '1px solid var(--line)' }}>
          <Placeholder product={product} ratio="4/5" big />
        </div>

        <div style={{ padding: '40px 36px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <div style={{ fontSize: 12, color: 'var(--fg-mute)', marginBottom: 6 }}>{product.brand}</div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              {product.name}
            </h2>
            <div style={{ marginTop: 6, fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>{product.tagline}</div>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'baseline' }}>
            {product.oldPrice && (
              <span style={{ color: 'var(--fg-dim)', textDecoration: 'line-through' }}>{formatPrice(product.oldPrice)}</span>
            )}
            <span style={{ fontSize: 24, color: 'var(--fg)', fontWeight: 700 }}>{formatPrice(product.price)}</span>
          </div>

          <p style={{ margin: 0, color: 'var(--fg-mute)', lineHeight: 1.65, fontSize: 14 }}>{product.desc}</p>

          {product.specs && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                padding: '14px 16px',
                background: 'var(--bg-soft)',
                border: '1px solid var(--line)',
                borderRadius: 8,
              }}
            >
              {product.specs.slice(0, 4).map(([k, v]) => (
                <div key={k}>
                  <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{k}</div>
                  <div style={{ fontSize: 13, marginTop: 2, fontWeight: 500 }}>{v}</div>
                </div>
              ))}
            </div>
          )}

          {product.sizes.length > 1 && (
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 10 }}>Variante</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    style={{
                      background: size === s ? 'var(--accent)' : 'transparent',
                      color: size === s ? 'var(--accent-fg)' : 'var(--fg)',
                      border: '1px solid ' + (size === s ? 'var(--accent)' : 'var(--line-strong)'),
                      padding: '8px 14px',
                      minWidth: 44,
                      fontSize: 13,
                      cursor: 'pointer',
                      borderRadius: 6,
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, marginTop: 'auto' }}>
            <div style={{ display: 'flex', border: '1px solid var(--line-strong)', borderRadius: 6, overflow: 'hidden' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={qtyBtn}>
                <Icon name="minus" size={14} />
              </button>
              <span style={{ width: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={qtyBtn}>
                <Icon name="plus" size={14} />
              </button>
            </div>
            <button
              onClick={() => {
                onAdd(product, { size: size || product.sizes[0], qty });
                onClose();
              }}
              style={{
                flex: 1,
                background: 'var(--accent)',
                color: 'var(--accent-fg)',
                border: 'none',
                padding: '0 24px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                borderRadius: 6,
              }}
            >
              Ajouter au panier
            </button>
          </div>

          <button
            onClick={() => {
              onOpen(product);
              onClose();
            }}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--accent)',
              fontSize: 13,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              alignSelf: 'flex-start',
              cursor: 'pointer',
              padding: 0,
              fontWeight: 600,
            }}
          >
            Voir la fiche complète <Icon name="arrow" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
