import { formatPrice } from '../data.js';

export function PriceRange({ min, max, value, onChange }) {
  const [lo, hi] = value;
  const setLo = (v) => onChange([Math.min(v, hi - 1000), hi]);
  const setHi = (v) => onChange([lo, Math.max(v, lo + 1000)]);

  return (
    <div>
      <div className="range-track" style={{ position: 'relative', height: 36, marginTop: 4 }}>
        {/* track */}
        <div style={{ position: 'absolute', left: 0, right: 0, top: 16, height: 4, background: 'var(--line)', borderRadius: 999 }} />
        {/* active range */}
        <div
          style={{
            position: 'absolute',
            top: 16,
            height: 4,
            background: 'var(--accent)',
            borderRadius: 999,
            left: ((lo - min) / (max - min)) * 100 + '%',
            right: ((max - hi) / (max - min)) * 100 + '%',
          }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={1000}
          value={lo}
          onChange={(e) => setLo(Number(e.target.value))}
          style={rangeStyle}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={1000}
          value={hi}
          onChange={(e) => setHi(Number(e.target.value))}
          style={rangeStyle}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--fg-mute)', marginTop: 4 }}>
        <span>{formatPrice(lo)}</span>
        <span>{formatPrice(hi)}</span>
      </div>
    </div>
  );
}

const rangeStyle = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: 36,
  background: 'transparent',
  appearance: 'none',
  WebkitAppearance: 'none',
  pointerEvents: 'none',
  outline: 'none',
};

// Both range inputs sit on top of each other; their thumbs are
// pointer-events:auto so users can grab either handle.
