import { Illustration } from './illustrations.jsx';
import { badgeStyle } from '../lib/styles.js';
import { assetUrl } from '../lib/api/client.js';

export function Placeholder({ product, ratio = '4/5', label = true, hoverShift = false, big = false, imageIndex = 0 }) {
  if (!product) return null;

  // Prefer real photo if available
  const photo = product.images?.[imageIndex] || product.images?.[0];

  const Comp = Illustration[product.sil] || Illustration.keyboard;
  const dark =
    product.color &&
    (product.color === '#0c0f15' ||
      product.color === '#1a1f29' ||
      product.color === '#2a2f3a' ||
      product.color.startsWith('#0') ||
      product.color.startsWith('#1') ||
      product.color.startsWith('#2'));
  const bg1 = dark ? 'var(--surface-2)' : 'var(--bg)';
  const bg2 = dark ? 'var(--bg)' : 'var(--surface-2)';

  return (
    <div
      className="ph"
      style={{
        aspectRatio: ratio.replace('/', ' / '),
        position: 'relative',
        overflow: 'hidden',
        background: photo ? 'var(--surface-2)' : `radial-gradient(120% 80% at 30% 20%, ${bg2}, ${bg1})`,
      }}
    >
      {photo ? (
        <img
          src={assetUrl(photo)}
          alt={product.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: hoverShift ? 'scale(1.03)' : 'none',
            transition: 'transform .5s cubic-bezier(.2,.7,.2,1)',
          }}
        />
      ) : (
        <>
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
            <defs>
              <pattern id={`grid-${product.id}`} x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="var(--grid-line)" strokeWidth="0.3" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill={`url(#grid-${product.id})`} />
          </svg>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="xMidYMid meet"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              transform: hoverShift ? 'translate(2px,-3px)' : 'none',
              transition: 'transform .5s cubic-bezier(.2,.7,.2,1)',
            }}
          >
            <Comp c={product.color} c2={product.color2} />
          </svg>
        </>
      )}

      {label && product.tagline && (
        <div
          style={{
            position: 'absolute',
            left: 14,
            bottom: 12,
            fontSize: big ? 12 : 11,
            color: 'var(--fg-mute)',
            fontWeight: 500,
          }}
        >
          {product.tagline.split(/[•·]/)[0].trim()}
        </div>
      )}

      <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', gap: 6, flexDirection: 'column', alignItems: 'flex-start' }}>
        {product.tags?.includes('sale') && (
          <span style={badgeStyle('var(--accent)', 'var(--accent-fg)')}>Promo</span>
        )}
        {product.tags?.includes('new') && (
          <span style={badgeStyle('var(--surface-inv)', 'var(--fg-inv)')}>Nouveau</span>
        )}
      </div>
    </div>
  );
}
