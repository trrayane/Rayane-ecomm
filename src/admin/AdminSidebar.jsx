import { Icon } from '../components/Icon.jsx';
import { Logo } from '../layout/Logo.jsx';

export function AdminSidebar({ tab, setTab, auth, nav, items, totals }) {
  return (
    <aside
      style={{
        gridArea: 'sidebar',
        background: 'var(--surface)',
        borderRight: '1px solid var(--line)',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 14px',
        position: 'sticky',
        top: 0,
        height: '100vh',
      }}
    >
      <button
        onClick={() => nav.go({ page: 'home' })}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--fg)',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: '-0.02em',
          padding: '6px 10px',
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          marginBottom: 4,
        }}
      >
        <Logo />
        Rayane<span style={{ color: 'var(--accent)' }}>/</span>
      </button>
      <div style={{ fontSize: 10, color: 'var(--fg-mute)', textTransform: 'uppercase', letterSpacing: '0.1em', padding: '0 10px 16px', fontWeight: 600 }}>
        Admin
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
        {items.map((it) => {
          const active = tab === it.key;
          const badge = totals[it.key];
          return (
            <button
              key={it.key}
              onClick={() => setTab(it.key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 12px',
                background: active ? 'var(--bg-soft)' : 'transparent',
                color: active ? 'var(--accent)' : 'var(--fg)',
                border: 'none',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
                textAlign: 'left',
                position: 'relative',
              }}
              onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = 'var(--bg-soft)'; }}
              onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              {active && (
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 8,
                    bottom: 8,
                    width: 3,
                    background: 'var(--accent)',
                    borderRadius: 2,
                  }}
                />
              )}
              <Icon name={it.icon} size={16} />
              <span style={{ flex: 1 }}>{it.label}</span>
              {badge != null && badge > 0 && (
                <span
                  style={{
                    fontSize: 11,
                    background: active ? 'var(--accent)' : 'var(--chip-bg)',
                    color: active ? 'var(--accent-fg)' : 'var(--fg-mute)',
                    padding: '1px 7px',
                    borderRadius: 10,
                    fontWeight: 600,
                  }}
                >
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div style={{ borderTop: '1px solid var(--line)', paddingTop: 12, marginTop: 12 }}>
        <div style={{ padding: '6px 10px', fontSize: 12, color: 'var(--fg-mute)' }}>
          Connecté en tant que
        </div>
        <div style={{ padding: '0 10px 10px', fontSize: 13, fontWeight: 500, wordBreak: 'break-all' }}>
          {auth.user?.email}
        </div>
        <button
          onClick={async () => {
            await auth.signOut();
            nav.go({ page: 'home' });
          }}
          style={{
            width: '100%',
            background: 'transparent',
            border: '1px solid var(--line-strong)',
            color: 'var(--fg)',
            padding: '8px 12px',
            fontSize: 13,
            cursor: 'pointer',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
