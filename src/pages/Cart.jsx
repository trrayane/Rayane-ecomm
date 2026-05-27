import { useState } from 'react';
import { Icon } from '../components/Icon.jsx';
import { Placeholder } from '../components/Placeholder.jsx';
import { SummaryRow } from '../components/SummaryRow.jsx';
import { Field } from '../components/Field.jsx';
import { formatPrice } from '../data.js';
import { qtyBtn } from '../lib/styles.js';
import { createOrder } from '../lib/api/orders.js';

export function Cart({ nav, cart, onRemove, onQty, onClearCart }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ name: '', phone: '', address: '', wilaya: 'Alger' });
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const subtotal = cart.reduce((s, it) => s + it.product.price * it.qty, 0);
  const shipping = subtotal >= 15000 ? 0 : 800;
  const total = subtotal + shipping;

  async function submitOrder() {
    setSubmitting(true);
    setSubmitError('');
    try {
      const order = await createOrder({ customer: form, cart, subtotal, shipping });
      setOrderNumber(order.order_number);
      setStep(2);
      onClearCart?.();
    } catch (err) {
      setSubmitError(err.message || 'Erreur lors de la création de la commande');
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.length === 0 && step < 2) {
    return (
      <div className="page-enter" style={{ padding: '100px 32px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 6vw, 80px)', margin: 0, fontWeight: 700, letterSpacing: '-0.03em' }}>
          Votre panier est vide.
        </h1>
        <p style={{ color: 'var(--fg-mute)', marginTop: 14 }}>Explorez la boutique et commencez votre setup.</p>
        <button
          onClick={() => nav.go({ page: 'category', slug: 'all' })}
          style={{
            marginTop: 24,
            background: 'var(--accent)',
            color: 'var(--accent-fg)',
            border: 'none',
            padding: '15px 28px',
            fontSize: 14,
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: 8,
          }}
        >
          Explorer la boutique
        </button>
      </div>
    );
  }

  return (
    <div className="page-enter" style={{ padding: '48px 32px 64px' }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(40px, 5vw, 64px)', margin: '0 0 4px', letterSpacing: '-0.03em' }}>
        {step === 2 ? 'Commande confirmée.' : 'Panier.'}
      </h1>
      <div style={{ display: 'flex', gap: 24, fontSize: 13, color: 'var(--fg-mute)', marginBottom: 32, fontWeight: 600 }}>
        {['1. Panier', '2. Livraison', '3. Confirmation'].map((s, i) => (
          <div key={s} style={{ color: i <= step ? 'var(--accent)' : 'var(--fg-mute)', display: 'flex', alignItems: 'center', gap: 8 }}>
            {i < step && <Icon name="check" size={14} />}
            {s}
          </div>
        ))}
      </div>

      {step === 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 48 }}>
          <div style={{ borderTop: '1px solid var(--line)' }}>
            {cart.map((it, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '120px 1fr auto',
                  gap: 22,
                  padding: '20px 0',
                  borderBottom: '1px solid var(--line)',
                  alignItems: 'center',
                }}
              >
                <div style={{ border: '1px solid var(--line)' }}>
                  <Placeholder product={it.product} ratio="4/5" label={false} />
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--fg-mute)' }}>{it.product.brand}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginTop: 2, fontWeight: 600, letterSpacing: '-0.01em' }}>{it.product.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--accent)', marginTop: 4 }}>{it.product.tagline}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-mute)', marginTop: 4 }}>Variante {it.size}</div>
                  <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ display: 'inline-flex', border: '1px solid var(--line-strong)' }}>
                      <button onClick={() => onQty(i, Math.max(1, it.qty - 1))} style={{ ...qtyBtn, width: 32, height: 32 }}>
                        <Icon name="minus" size={12} />
                      </button>
                      <span style={{ width: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600 }}>{it.qty}</span>
                      <button onClick={() => onQty(i, it.qty + 1)} style={{ ...qtyBtn, width: 32, height: 32 }}>
                        <Icon name="plus" size={12} />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(i)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--fg-mute)',
                        fontSize: 12,
                        cursor: 'pointer',
                        textDecoration: 'underline',
                        textUnderlineOffset: 2,
                      }}
                    >
                      Retirer
                    </button>
                  </div>
                </div>
                <div style={{ fontSize: 16, color: 'var(--fg)', fontWeight: 700 }}>{formatPrice(it.product.price * it.qty)}</div>
              </div>
            ))}
          </div>
          <aside style={{ padding: '24px', background: 'var(--surface)', border: '1px solid var(--line)', height: 'fit-content', position: 'sticky', top: 90 }}>
            <div style={{ fontSize: 14, color: 'var(--fg)', marginBottom: 16, fontWeight: 600 }}>Résumé</div>
            <SummaryRow label="Sous-total" val={formatPrice(subtotal)} />
            <SummaryRow label="Livraison" val={shipping === 0 ? 'Offerte' : formatPrice(shipping)} highlight={shipping === 0} />
            <div style={{ height: 1, background: 'var(--line)', margin: '14px 0' }} />
            <SummaryRow label="Total" val={formatPrice(total)} big />
            <button
              onClick={() => setStep(1)}
              style={{
                marginTop: 18,
                width: '100%',
                background: 'var(--accent)',
                color: 'var(--accent-fg)',
                border: 'none',
                padding: '15px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                borderRadius: 8,
              }}
            >
              Passer à la livraison →
            </button>
            <div
              style={{
                marginTop: 14,
                padding: '10px',
                border: '1px dashed var(--line-strong)',
                fontSize: 12,
                color: subtotal >= 15000 ? 'var(--accent)' : 'var(--fg-mute)',
                textAlign: 'center',
              }}
            >
              {subtotal >= 15000 ? '✓ Livraison offerte' : `Plus que ${formatPrice(15000 - subtotal)} pour la livraison offerte`}
            </div>
          </aside>
        </div>
      )}

      {step === 1 && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 48 }}>
          <div>
            <div style={{ fontSize: 14, color: 'var(--fg)', marginBottom: 18, fontWeight: 600 }}>Informations de livraison</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <Field label="Nom complet" val={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Field label="Téléphone" val={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
              <Field label="Adresse" val={form.address} onChange={(v) => setForm({ ...form, address: v })} full />
              <Field label="Wilaya" val={form.wilaya} onChange={(v) => setForm({ ...form, wilaya: v })} />
              <Field label="Code postal" val={form.zip} onChange={(v) => setForm({ ...form, zip: v })} />
            </div>
            <div style={{ marginTop: 32 }}>
              <div style={{ fontSize: 14, color: 'var(--fg)', marginBottom: 14, fontWeight: 600 }}>Mode de paiement</div>
              <div style={{ display: 'grid', gap: 8 }}>
                <div style={{ padding: '18px 20px', border: '2px solid var(--accent)', background: 'var(--surface)', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <Icon name="wallet" size={22} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600 }}>Paiement à la livraison</div>
                    <div style={{ fontSize: 12, color: 'var(--fg-mute)', marginTop: 2 }}>Espèces à la réception. Zéro risque.</div>
                  </div>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-fg)' }}>
                    <Icon name="check" size={12} />
                  </div>
                </div>
                <div style={{ padding: '18px 20px', border: '1px solid var(--line)', background: 'var(--surface)', display: 'flex', alignItems: 'center', gap: 14, opacity: 0.7 }}>
                  <Icon name="chip" size={22} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600 }}>CIB / EDAHABIA</div>
                    <div style={{ fontSize: 12, color: 'var(--fg-mute)' }}>Bientôt disponible</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <aside style={{ padding: '24px', background: 'var(--surface)', border: '1px solid var(--line)', height: 'fit-content', position: 'sticky', top: 90 }}>
            <div style={{ fontSize: 14, color: 'var(--fg)', marginBottom: 16, fontWeight: 600 }}>Votre commande</div>
            {cart.map((it, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10, fontSize: 13 }}>
                <div style={{ flex: 1 }}>
                  {it.qty} × {it.product.name} <span style={{ color: 'var(--fg-mute)' }}>· {it.size}</span>
                </div>
                <div style={{ fontWeight: 600 }}>{formatPrice(it.product.price * it.qty)}</div>
              </div>
            ))}
            <div style={{ height: 1, background: 'var(--line)', margin: '14px 0' }} />
            <SummaryRow label="Sous-total" val={formatPrice(subtotal)} />
            <SummaryRow label="Livraison" val={shipping === 0 ? 'OFFERTE' : formatPrice(shipping)} highlight={shipping === 0} />
            <div style={{ height: 1, background: 'var(--line)', margin: '14px 0' }} />
            <SummaryRow label="Total" val={formatPrice(total)} big />
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <button
                onClick={() => setStep(0)}
                style={{
                  flex: '0 0 auto',
                  background: 'transparent',
                  border: '1px solid var(--line-strong)',
                  color: 'var(--fg)',
                  padding: '14px 18px',
                  fontSize: 14,
                  cursor: 'pointer',
                  borderRadius: 8,
                }}
              >
                ←
              </button>
              <button
                onClick={submitOrder}
                disabled={submitting || !form.name || !form.phone || !form.address}
                style={{
                  flex: 1,
                  background: 'var(--accent)',
                  color: 'var(--accent-fg)',
                  border: 'none',
                  padding: '14px',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: submitting ? 'wait' : 'pointer',
                  borderRadius: 8,
                  opacity: submitting || !form.name || !form.phone || !form.address ? 0.6 : 1,
                }}
              >
                {submitting ? 'Envoi...' : 'Confirmer la commande'}
              </button>
            </div>
            {submitError && (
              <div style={{ marginTop: 12, padding: '10px 12px', background: 'rgba(255,80,80,0.08)', border: '1px solid rgba(255,80,80,0.3)', color: 'salmon', fontSize: 12, borderRadius: 6 }}>
                {submitError}
              </div>
            )}
          </aside>
        </div>
      )}

      {step === 2 && (
        <div style={{ padding: '40px 0', textAlign: 'center', maxWidth: 580, margin: '0 auto' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--accent)', color: 'var(--accent-fg)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
            <Icon name="check" size={40} stroke={2} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 32, margin: 0, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Merci. Commande confirmée.
          </h2>
          <p style={{ color: 'var(--fg-mute)', marginTop: 14, lineHeight: 1.7 }}>
            N° de commande <strong style={{ color: 'var(--accent)' }}>#{orderNumber || '—'}</strong>.<br />
            Vous recevrez un SMS de confirmation. Livraison estimée sous 24-48h pour Alger, 2-5 jours pour les autres wilayas.
          </p>
          <button
            onClick={() => nav.go({ page: 'home' })}
            style={{
              marginTop: 24,
              background: 'var(--accent)',
              color: 'var(--accent-fg)',
              border: 'none',
              padding: '15px 28px',
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              borderRadius: 8,
            }}
          >
            Retour à l'accueil
          </button>
        </div>
      )}
    </div>
  );
}
