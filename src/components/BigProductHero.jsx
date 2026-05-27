import { Illustration } from './illustrations.jsx';

export function BigProductHero({ product }) {
  const Comp = Illustration[product.sil] || Illustration.mouse;
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" style={{ width: '85%', height: '85%' }}>
        <Comp c={product.color} c2={product.color2} />
      </svg>
    </div>
  );
}
