import { Icon } from './Icon.jsx';
import { Illustration } from './illustrations.jsx';

export function EditBanner({ eyebrow, title, cta, product, onClick, bg, inv }) {
  const Comp = Illustration[product.sil] || Illustration.keyboard;
  return (
    <button
      onClick={onClick}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: bg,
        color: inv ? 'var(--fg-inv)' : 'var(--fg)',
        aspectRatio: '16/10',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '32px',
        textAlign: 'left',
        border: inv ? 'none' : '1px solid var(--line)',
      }}
    >
      <svg viewBox="0 0 100 100" style={{ position: 'absolute', right: -30, top: '50%', transform: 'translateY(-50%)', width: '60%', opacity: 0.95 }}>
        <Comp c={product.color} c2={product.color2} />
      </svg>
      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>{eyebrow}</div>
        <h3 style={{ margin: '14px 0 0', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(32px, 4vw, 52px)', lineHeight: 1, letterSpacing: '-0.03em', whiteSpace: 'pre-line' }}>
          {title}
        </h3>
      </div>
      <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
        {cta} <Icon name="arrow" size={14} />
      </div>
    </button>
  );
}
