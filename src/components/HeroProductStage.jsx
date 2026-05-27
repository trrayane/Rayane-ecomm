import { Illustration } from './illustrations.jsx';
import { CalloutLine } from './CalloutLine.jsx';

export function HeroProductStage({ product }) {
  const Comp = Illustration[product.sil] || Illustration.keyboard;
  return (
    <div className="page-enter" style={{ position: 'absolute', inset: 0, padding: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="hero-grid" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
            <path d="M 6 0 L 0 0 0 6" fill="none" stroke="var(--grid-line)" strokeWidth="0.2" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#hero-grid)" />
      </svg>

      <div style={{ position: 'relative', width: '90%', maxWidth: 560, aspectRatio: '1.1/1' }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }}>
          <Comp c={product.color} c2={product.color2} />
        </svg>
        <CalloutLine top="14%" left="58%" label="USB-C 100W" sub="charge rapide" />
        <CalloutLine
          top="62%"
          left="22%"
          label={product.specs?.[0]?.[1] || 'Premium'}
          sub={product.specs?.[0]?.[0]?.toLowerCase() || ''}
        />
        <CalloutLine
          top="38%"
          left="84%"
          label={product.specs?.[1]?.[1] || ''}
          sub={product.specs?.[1]?.[0]?.toLowerCase() || ''}
        />
      </div>
    </div>
  );
}
