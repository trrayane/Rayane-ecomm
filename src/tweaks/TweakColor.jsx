import { TweakRow } from './TweakRow.jsx';

export function TweakColor({ label, value, options, onChange }) {
  return (
    <TweakRow label={label}>
      <div className="twk-chips">
        {options.map((c) => (
          <button
            key={c}
            type="button"
            className="twk-chip"
            data-on={c === value ? '1' : '0'}
            style={{ background: c }}
            onClick={() => onChange(c)}
            aria-label={c}
          />
        ))}
      </div>
    </TweakRow>
  );
}
