import { Icon } from './Icon.jsx';

export function Toast({ message }) {
  if (!message) return null;
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'var(--surface-inv)',
        color: 'var(--fg-inv)',
        padding: '12px 22px',
        fontSize: 14,
        fontWeight: 500,
        borderRadius: 8,
        zIndex: 200,
        boxShadow: 'var(--shadow-elev)',
        animation: 'fadeUp .25s ease both',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span style={{ color: 'var(--accent)' }}>
        <Icon name="check" size={14} />
      </span>
      {message}
    </div>
  );
}
