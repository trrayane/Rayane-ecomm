import { useState, useEffect } from 'react';
import { Icon } from './Icon.jsx';
import { Placeholder } from './Placeholder.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { formatPrice } from '../data.js';

const STEPS = [
  {
    key: 'usage',
    q: 'Quel est votre usage principal ?',
    opts: [
      { v: 'gaming',   label: 'Gaming compétitif', sub: 'Vitesse, latence basse, polling élevé' },
      { v: 'creative', label: 'Création & studio', sub: 'Couleurs précises, audio de référence' },
      { v: 'office',   label: 'Productivité',      sub: 'Silencieux, ergonomique, longue durée' },
    ],
  },
  {
    key: 'budget',
    q: 'Budget pour le setup',
    opts: [
      { v: 'low',  label: 'Sous 30 000 DA', sub: '2-3 essentiels' },
      { v: 'mid',  label: '30 - 80 000 DA', sub: 'Un setup équilibré' },
      { v: 'high', label: '80 000+ DA',     sub: 'Sans compromis' },
    ],
  },
  {
    key: 'aesthetic',
    q: 'Esthétique préférée',
    opts: [
      { v: 'dark',  label: 'Sombre — discrète',    sub: 'Tons noir, gris, peu de RGB' },
      { v: 'rgb',   label: 'RGB — performance',    sub: 'Accents lumineux, gaming' },
      { v: 'light', label: 'Claire — minimaliste', sub: 'Blanc, aluminium brossé' },
    ],
  },
];

const finderOptStyle = {
  textAlign: 'left',
  background: 'transparent',
  color: 'var(--fg)',
  border: '1px solid var(--line-strong)',
  padding: '16px 20px',
  borderRadius: 8,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: 12,
  transition: 'all .2s',
  cursor: 'pointer',
};

export function StyleFinder({ open, onClose, onAdd }) {
  const { products } = useCatalog();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!open) {
      setStep(0);
      setAnswers({});
      setResult(null);
    }
  }, [open]);

  if (!open) return null;

  const pick = (val) => {
    const next = { ...answers, [STEPS[step].key]: val };
    setAnswers(next);
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }
    let pool = [...products];
    if (next.usage === 'gaming') {
      pool = pool.filter(
        (p) =>
          p.chips?.some((c) => ['Gaming', '8K Hz', 'Esports', '7.1', 'Fast'].includes(c)) ||
          p.category === 'mice' ||
          (p.category === 'keyboards' && p.tags?.includes('best'))
      );
    } else if (next.usage === 'creative') {
      pool = pool.filter(
        (p) =>
          ['monitors', 'microphones', 'audio'].includes(p.category) ||
          p.chips?.some((c) => ['Studio', '4K', 'Hi-Res', 'Open-back', 'Audiophile'].includes(c))
      );
    } else if (next.usage === 'office') {
      pool = pool.filter(
        (p) =>
          p.chips?.some((c) => ['Silent', 'Ergonomic', 'Multi-device', 'Low-profile'].includes(c)) ||
          p.category === 'accessories'
      );
    }
    if (next.aesthetic === 'light') pool = pool.filter((p) => ['#cdd3dc', '#e8eaee', '#f5f1e8'].includes(p.color));
    if (next.aesthetic === 'dark')  pool = pool.filter((p) => ['#0c0f15', '#1a1f29', '#2a2f3a'].includes(p.color));
    if (next.budget === 'low')  pool = pool.filter((p) => p.price <= 15000);
    if (next.budget === 'high') pool = pool.filter((p) => p.price >= 20000);
    const picks = pool.slice(0, 3);
    setResult({ usage: next.usage, items: picks.length >= 2 ? picks : products.slice(0, 3) });
  };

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
        zIndex: 120,
        padding: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="fade-up"
        style={{
          background: 'var(--surface)',
          color: 'var(--fg)',
          maxWidth: result ? 920 : 560,
          width: '100%',
          padding: result ? '40px 40px 32px' : '44px 44px 36px',
          position: 'relative',
          border: '1px solid var(--line-strong)',
          boxShadow: 'var(--shadow-elev)',
          borderRadius: 12,
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            background: 'transparent',
            border: 'none',
            color: 'var(--fg)',
            padding: 8,
            cursor: 'pointer',
            borderRadius: 6,
          }}
        >
          <Icon name="close" size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24, color: 'var(--accent)' }}>
          <Icon name="sparkle" size={16} />
          <div style={{ fontSize: 13, fontWeight: 600 }}>Trouvez votre setup</div>
        </div>

        {!result && (
          <div className="fade-up" key={step}>
            <h2 style={{ margin: '0 0 24px', fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em' }}>
              {STEPS[step].q}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {STEPS[step].opts.map((o) => (
                <button
                  key={o.v}
                  onClick={() => pick(o.v)}
                  style={finderOptStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--bg-soft)';
                    e.currentTarget.style.borderColor = 'var(--accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.borderColor = 'var(--line-strong)';
                  }}
                >
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>
                      {o.label}
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginTop: 3 }}>{o.sub}</div>
                  </div>
                  <Icon name="arrow" size={18} />
                </button>
              ))}
            </div>
            <div style={{ marginTop: 22, display: 'flex', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
              {STEPS.map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: i === step ? 28 : 6,
                    height: 2,
                    background: i <= step ? 'var(--accent)' : 'var(--line-strong)',
                    transition: 'width .3s',
                  }}
                />
              ))}
              <span style={{ marginLeft: 10, fontSize: 12, color: 'var(--fg-mute)' }}>
                {step + 1} / {STEPS.length}
              </span>
            </div>
          </div>
        )}

        {result && (
          <div className="fade-up">
            <h2 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, letterSpacing: '-0.02em' }}>
              Votre setup recommandé.
            </h2>
            <p style={{ margin: '0 0 24px', color: 'var(--fg-mute)', fontSize: 14 }}>
              3 produits choisis pour vous — ajoutez tout en un clic.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14 }}>
              {result.items.map((p) => (
                <div key={p.id} style={{ border: '1px solid var(--line)', background: 'var(--bg-soft)', borderRadius: 8, overflow: 'hidden' }}>
                  <Placeholder product={p} />
                  <div style={{ padding: '10px 12px 12px' }}>
                    <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{p.brand}</div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, marginTop: 2, letterSpacing: '-0.01em' }}>
                      {p.name}
                    </div>
                    <div style={{ marginTop: 6, fontSize: 14, color: 'var(--accent)', fontWeight: 700 }}>{formatPrice(p.price)}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              <button
                onClick={() => {
                  result.items.forEach((p) => onAdd(p, { size: p.sizes[0], qty: 1 }));
                  onClose();
                }}
                style={{
                  flex: 1,
                  background: 'var(--accent)',
                  color: 'var(--accent-fg)',
                  border: 'none',
                  padding: '15px 24px',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  borderRadius: 8,
                }}
              >
                Ajouter le setup — {formatPrice(result.items.reduce((s, p) => s + p.price, 0))}
              </button>
              <button
                onClick={() => {
                  setResult(null);
                  setStep(0);
                  setAnswers({});
                }}
                style={{
                  background: 'transparent',
                  color: 'var(--fg)',
                  border: '1px solid var(--line-strong)',
                  padding: '15px 22px',
                  fontSize: 13,
                  cursor: 'pointer',
                  borderRadius: 8,
                }}
              >
                Refaire
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
