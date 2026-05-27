import { useState, useRef, useEffect } from 'react';
import { Icon } from '../components/Icon.jsx';
import { Logo } from './Logo.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';

export function Header({ nav, cartCount, onCartOpen, mode, onToggleMode }) {
  const { categories, products } = useCatalog();
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const catRef = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const matches = searchQuery
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tagline?.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  return (
    <header
      style={{
        background: 'var(--bg)',
        color: 'var(--fg)',
        borderBottom: '1px solid var(--line)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backdropFilter: 'blur(12px)',
      }}
    >
      <div
        style={{
          maxWidth: 1400,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          alignItems: 'center',
          padding: '16px 32px',
          gap: 40,
        }}
      >
        {/* LEFT: Logo */}
        <button
          onClick={() => nav.go({ page: 'home' })}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'inherit',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: 22,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            padding: 0,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Logo />
          Rayane<span style={{ color: 'var(--accent)' }}>/</span>
        </button>

        {/* CENTER: nav + search bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, justifyContent: 'center' }}>
          <nav style={{ display: 'flex', gap: 4, fontSize: 14, fontWeight: 500 }}>
            <div ref={catRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setCatOpen((o) => !o)}
                style={navLinkStyle(nav.page === 'category' && !nav.filter)}
              >
                Catégories
                <span style={{ marginLeft: 6, fontSize: 10, opacity: 0.6 }}>
                  {catOpen ? '▴' : '▾'}
                </span>
              </button>
              {catOpen && (
                <div
                  style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    marginTop: 8,
                    background: 'var(--surface)',
                    border: '1px solid var(--line)',
                    borderRadius: 10,
                    boxShadow: 'var(--shadow-elev)',
                    padding: 10,
                    minWidth: 260,
                    display: 'grid',
                    gap: 2,
                    zIndex: 60,
                  }}
                >
                  <button
                    onClick={() => {
                      nav.go({ page: 'category', slug: 'all' });
                      setCatOpen(false);
                    }}
                    style={dropdownItem}
                  >
                    <Icon name="grid" size={16} />
                    Toute la boutique
                    <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--fg-mute)' }}>
                      {products.length}
                    </span>
                  </button>
                  <div style={{ height: 1, background: 'var(--line)', margin: '4px 0' }} />
                  {categories
                    .filter((c) => c.slug !== 'all')
                    .map((c) => {
                      const count = products.filter((p) => p.category === c.slug).length;
                      return (
                        <button
                          key={c.slug}
                          onClick={() => {
                            nav.go({ page: 'category', slug: c.slug });
                            setCatOpen(false);
                          }}
                          style={dropdownItem}
                        >
                          {c.name}
                          <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--fg-mute)' }}>
                            {count}
                          </span>
                        </button>
                      );
                    })}
                </div>
              )}
            </div>

            <button
              onClick={() => nav.go({ page: 'category', slug: 'all', filter: 'new' })}
              style={navLinkStyle(nav.filter === 'new')}
            >
              Nouveautés
            </button>
            <button
              onClick={() => nav.go({ page: 'category', slug: 'all', filter: 'best' })}
              style={navLinkStyle(nav.filter === 'best')}
            >
              Best sellers
            </button>
            <button
              onClick={() => nav.go({ page: 'category', slug: 'all', filter: 'sale' })}
              style={{ ...navLinkStyle(nav.filter === 'sale'), color: 'var(--accent)' }}
            >
              Soldes
            </button>
            <button
              onClick={() => nav.go({ page: 'about' })}
              style={navLinkStyle(nav.page === 'about')}
            >
              À propos
            </button>
          </nav>
        </div>

        {/* RIGHT: search + account + cart */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setSearchOpen((o) => !o)}
              title="Rechercher"
              style={ghostBtn}
            >
              <Icon name="search" size={16} />
            </button>
            {searchOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  right: 0,
                  marginTop: 8,
                  background: 'var(--surface)',
                  border: '1px solid var(--line)',
                  borderRadius: 10,
                  boxShadow: 'var(--shadow-elev)',
                  padding: 10,
                  width: 340,
                  zIndex: 60,
                }}
              >
                <input
                  autoFocus
                  type="text"
                  placeholder="Rechercher un produit..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    background: 'var(--input-bg)',
                    color: 'var(--fg)',
                    border: '1px solid var(--line-strong)',
                    padding: '10px 12px',
                    fontSize: 14,
                    outline: 'none',
                    borderRadius: 6,
                    boxSizing: 'border-box',
                  }}
                />
                {matches.length > 0 && (
                  <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {matches.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          nav.go({ page: 'product', slug: p.slug });
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        style={searchResultItem}
                      >
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{p.tagline}</div>
                      </button>
                    ))}
                  </div>
                )}
                {searchQuery && matches.length === 0 && (
                  <div style={{ marginTop: 8, padding: 12, fontSize: 12, color: 'var(--fg-mute)', textAlign: 'center' }}>
                    Aucun résultat
                  </div>
                )}
              </div>
            )}
          </div>

          <button onClick={onToggleMode} title="Mode" style={ghostBtn}>
            <Icon name={mode === 'dark' ? 'sun' : 'moon'} size={16} />
          </button>

          <button title="Compte" style={ghostBtn}>
            <Icon name="user" size={16} />
          </button>

          <div style={{ width: 1, height: 22, background: 'var(--line)', margin: '0 6px' }} />

          <button
            onClick={onCartOpen}
            style={{
              background: 'var(--fg)',
              color: 'var(--bg)',
              border: 'none',
              padding: '8px 14px 8px 12px',
              borderRadius: 8,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <Icon name="cart" size={14} />
            <span style={{ fontSize: 13, fontWeight: 600 }}>Panier</span>
            <span
              style={{
                background: 'var(--accent)',
                color: 'var(--accent-fg)',
                minWidth: 18,
                height: 18,
                borderRadius: 9,
                fontSize: 11,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 5px',
                fontWeight: 700,
              }}
            >
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

const navLinkStyle = (active) => ({
  background: 'transparent',
  border: 'none',
  color: active ? 'var(--accent)' : 'var(--fg)',
  fontFamily: 'inherit',
  fontSize: 14,
  fontWeight: active ? 600 : 500,
  padding: '8px 14px',
  borderRadius: 8,
  cursor: 'pointer',
  transition: 'color .15s, background .15s',
  display: 'inline-flex',
  alignItems: 'center',
});

const ghostBtn = {
  background: 'transparent',
  border: 'none',
  color: 'var(--fg)',
  width: 36,
  height: 36,
  padding: 0,
  cursor: 'pointer',
  borderRadius: 8,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'background .15s',
};

const dropdownItem = {
  background: 'transparent',
  border: 'none',
  color: 'var(--fg)',
  padding: '10px 12px',
  textAlign: 'left',
  cursor: 'pointer',
  fontSize: 14,
  borderRadius: 6,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 10,
  width: '100%',
};

const searchResultItem = {
  background: 'transparent',
  border: 'none',
  color: 'var(--fg)',
  padding: '8px 10px',
  textAlign: 'left',
  cursor: 'pointer',
  borderRadius: 6,
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
};
