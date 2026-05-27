import { Icon } from '../components/Icon.jsx';
import { Placeholder } from '../components/Placeholder.jsx';
import { formatPrice } from '../data.js';
import { qtyMini } from '../lib/styles.js';

export function CartDrawer({ open, items, onClose, onRemove, onQty, nav }) {
  const total = items.reduce((s, it) => s + it.product.price * it.qty, 0);

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'var(--scrim)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .3s',
          zIndex: 90,
        }}
      />
      <aside
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'min(460px, 92vw)',
          background: 'var(--bg)',
          color: 'var(--fg)',
          zIndex: 95,
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .35s cubic-bezier(.2,.7,.2,1)',
          display: 'flex',
          flexDirection: 'column',
          borderLeft: '1px solid var(--line)',
          boxShadow: 'var(--shadow-elev)',
        }}
      >
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon name="cart" size={18} />
            <div style={{ fontSize: 15, fontWeight: 600 }}>Panier ({items.length})</div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--fg)', padding: 6, cursor: 'pointer' }}>
            <Icon name="close" size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, textAlign: 'center', gap: 14 }}>
            <div style={{ width: 64, height: 64, border: '1px dashed var(--line-strong)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="cart" size={28} stroke={1.2} />
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600 }}>Votre panier est vide.</div>
            <p style={{ color: 'var(--fg-mute)', maxWidth: 280, fontSize: 14 }}>Explorez la boutique et commencez votre setup.</p>
            <button
              onClick={() => {
                onClose();
                nav.go({ page: 'category', slug: 'all' });
              }}
              style={{
                marginTop: 6,
                background: 'var(--accent)',
                color: 'var(--accent-fg)',
                border: 'none',
                padding: '14px 26px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                borderRadius: 6,
              }}
            >
              Explorer la boutique
            </button>
          </div>
        ) : (
          <>
            <div style={{ flex: 1, overflowY: 'auto' }}>
              {items.map((it, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '88px 1fr auto', gap: 14, padding: '16px 24px', borderBottom: '1px solid var(--line)' }}>
                  <div style={{ border: '1px solid var(--line)' }}>
                    <Placeholder product={it.product} ratio="4/5" label={false} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{it.product.brand}</div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, lineHeight: 1.2, marginTop: 2, letterSpacing: '-0.01em' }}>
                        {it.product.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--fg-mute)', marginTop: 4 }}>Variante {it.size}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ display: 'inline-flex', border: '1px solid var(--line-strong)', borderRadius: 6, overflow: 'hidden' }}>
                        <button onClick={() => onQty(i, Math.max(1, it.qty - 1))} style={qtyMini}>
                          <Icon name="minus" size={12} />
                        </button>
                        <span style={{ width: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 500 }}>{it.qty}</span>
                        <button onClick={() => onQty(i, it.qty + 1)} style={qtyMini}>
                          <Icon name="plus" size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => onRemove(i)}
                        style={{ background: 'transparent', border: 'none', color: 'var(--fg-mute)', fontSize: 12, cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 2 }}
                      >
                        Retirer
                      </button>
                    </div>
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--fg)', fontWeight: 600 }}>{formatPrice(it.product.price * it.qty)}</div>
                </div>
              ))}
            </div>
            <div style={{ padding: '20px 24px', borderTop: '1px solid var(--line)', background: 'var(--bg-soft)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 14, color: 'var(--fg-mute)' }}>
                <span>Sous-total</span>
                <span style={{ color: 'var(--fg)' }}>{formatPrice(total)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 14, color: 'var(--fg-mute)' }}>
                <span>Livraison</span>
                <span style={{ color: total >= 15000 ? 'var(--accent)' : 'var(--fg)' }}>{total >= 15000 ? 'Offerte' : '800 DA'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
                <span style={{ fontSize: 18, fontWeight: 600 }}>Total</span>
                <span style={{ fontSize: 20, fontWeight: 700 }}>{formatPrice(total + (total >= 15000 ? 0 : 800))}</span>
              </div>
              <button
                onClick={() => {
                  onClose();
                  nav.go({ page: 'cart' });
                }}
                style={{
                  width: '100%',
                  background: 'var(--accent)',
                  color: 'var(--accent-fg)',
                  border: 'none',
                  padding: '15px',
                  fontSize: 14,
                  marginBottom: 8,
                  fontWeight: 600,
                  cursor: 'pointer',
                  borderRadius: 6,
                }}
              >
                Passer la commande
              </button>
              <button
                onClick={onClose}
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: 'var(--fg)',
                  border: '1px solid var(--line-strong)',
                  padding: '13px',
                  fontSize: 13,
                  cursor: 'pointer',
                  borderRadius: 6,
                }}
              >
                Continuer les achats
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
