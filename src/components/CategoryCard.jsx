import { Icon } from './Icon.jsx';
import { Placeholder } from './Placeholder.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';

const iconMap = {
  keyboards: 'keyboard',
  mice: 'mouse',
  audio: 'headset',
  monitors: 'monitor',
  microphones: 'mic',
  mousepads: 'mousepad',
  webcams: 'webcam',
  accessories: 'hub',
};

export function CategoryCard({ cat, onClick }) {
  const { products } = useCatalog();
  const sample = products.find((p) => p.category === cat.slug) || products[0];
  const count = products.filter((p) => p.category === cat.slug).length;
  return (
    <button
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent)';
        e.currentTarget.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--line)';
        e.currentTarget.style.transform = 'none';
      }}
      style={{
        background: 'var(--card-bg)',
        border: '1px solid var(--line)',
        cursor: 'pointer',
        padding: 0,
        color: 'var(--fg)',
        textAlign: 'left',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color .25s, transform .25s',
      }}
    >
      <div style={{ aspectRatio: '4/3', borderBottom: '1px solid var(--line)' }}>
        <Placeholder product={sample} ratio="4/3" label={false} />
      </div>
      <div style={{ padding: '14px 18px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>
            {cat.name}
          </div>
          <div style={{ fontSize: 12, color: 'var(--fg-mute)', marginTop: 2 }}>{count} produits</div>
        </div>
        <div style={{ color: 'var(--accent)' }}>
          <Icon name={iconMap[cat.slug] || 'grid'} size={20} />
        </div>
      </div>
    </button>
  );
}
