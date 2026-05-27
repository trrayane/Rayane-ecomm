import { useState, useMemo } from 'react';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { createProduct, updateProduct, deleteProduct } from '../lib/api/products.js';
import { ProductForm } from './ProductForm.jsx';
import { Placeholder } from '../components/Placeholder.jsx';
import { Dropdown } from '../components/Dropdown.jsx';
import { Icon } from '../components/Icon.jsx';
import { formatPrice } from '../data.js';

export function ProductsTab() {
  const { products, categories, refresh } = useCatalog();
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [sort, setSort] = useState('newest');

  const filtered = useMemo(() => {
    let list = products;
    if (categoryFilter !== 'all') list = list.filter((p) => p.category === categoryFilter);
    if (stockFilter === 'in')      list = list.filter((p) => (p.stock ?? 0) > 5);
    if (stockFilter === 'low')     list = list.filter((p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) <= 5);
    if (stockFilter === 'out')     list = list.filter((p) => (p.stock ?? 0) === 0);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q)
      );
    }
    if (sort === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'name-asc')   list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === 'stock-asc')  list = [...list].sort((a, b) => (a.stock ?? 0) - (b.stock ?? 0));
    return list;
  }, [products, search, categoryFilter, stockFilter, sort]);

  async function handleSubmit(data) {
    setBusy(true);
    setError('');
    try {
      if (editing === 'new') await createProduct(data);
      else await updateProduct(editing.id, data);
      await refresh();
      setEditing(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete(p) {
    if (!confirm(`Supprimer "${p.name}" ?`)) return;
    try {
      await deleteProduct(p.id);
      await refresh();
    } catch (err) {
      alert(err.message);
    }
  }

  if (editing) {
    return (
      <div>
        <button onClick={() => setEditing(null)} style={backBtn}>
          ← Retour à la liste
        </button>
        <PageHeader
          title={editing === 'new' ? 'Nouveau produit' : `Modifier — ${editing.name}`}
          sub="Remplis les infos, l'aperçu à droite se met à jour en direct"
        />
        {error && <div style={errBox}>{error}</div>}
        <ProductForm
          initial={editing === 'new' ? null : editing}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
          busy={busy}
        />
      </div>
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <PageHeader title="Produits" sub={`${products.length} produits dans le catalogue`} noBottom />
        <button
          onClick={() => setEditing('new')}
          style={{
            background: 'var(--accent)',
            color: 'var(--accent-fg)',
            border: 'none',
            padding: '10px 18px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: 8,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Icon name="plus" size={14} /> Nouveau produit
        </button>
      </div>

      {/* Toolbar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto auto auto',
          gap: 10,
          marginBottom: 16,
          padding: 12,
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 10,
        }}
      >
        <div style={{ position: 'relative' }}>
          <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--fg-mute)', display: 'flex' }}>
            <Icon name="search" size={14} />
          </div>
          <input
            type="text"
            placeholder="Rechercher par nom, slug, marque..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%',
              background: 'var(--input-bg)',
              color: 'var(--fg)',
              border: '1px solid var(--line-strong)',
              padding: '8px 10px 8px 32px',
              fontSize: 13,
              outline: 'none',
              borderRadius: 6,
              boxSizing: 'border-box',
            }}
          />
        </div>
        <Dropdown
          label="Catégorie:"
          value={categoryFilter}
          onChange={setCategoryFilter}
          width={200}
          options={[
            { value: 'all', label: 'Toutes' },
            ...categories.filter((c) => c.slug !== 'all').map((c) => ({ value: c.slug, label: c.name })),
          ]}
        />
        <Dropdown
          label="Stock:"
          value={stockFilter}
          onChange={setStockFilter}
          width={170}
          options={[
            { value: 'all', label: 'Tous' },
            { value: 'in',  label: 'En stock (>5)' },
            { value: 'low', label: 'Stock faible (≤5)' },
            { value: 'out', label: 'Rupture' },
          ]}
        />
        <Dropdown
          label="Tri:"
          value={sort}
          onChange={setSort}
          width={200}
          options={[
            { value: 'newest',     label: 'Plus récents' },
            { value: 'name-asc',   label: 'Nom A-Z' },
            { value: 'price-asc',  label: 'Prix croissant' },
            { value: 'price-desc', label: 'Prix décroissant' },
            { value: 'stock-asc',  label: 'Stock croissant' },
          ]}
        />
      </div>

      {/* Table */}
      <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '60px 2fr 1fr 100px 1fr auto',
          gap: 16,
          padding: '10px 16px',
          borderBottom: '1px solid var(--line)',
          background: 'var(--bg-soft)',
          fontSize: 11,
          fontWeight: 600,
          color: 'var(--fg-mute)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
        }}>
          <div></div>
          <div>Produit</div>
          <div>Catégorie</div>
          <div style={{ textAlign: 'center' }}>Stock</div>
          <div style={{ textAlign: 'right' }}>Prix</div>
          <div></div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ padding: 60, textAlign: 'center', color: 'var(--fg-mute)' }}>
            Aucun produit ne correspond.
          </div>
        ) : (
          filtered.map((p, i) => (
            <div
              key={p.id || p.slug}
              style={{
                display: 'grid',
                gridTemplateColumns: '60px 2fr 1fr 100px 1fr auto',
                gap: 16,
                padding: '12px 16px',
                alignItems: 'center',
                borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                transition: 'background .15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--bg-soft)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{ width: 52, border: '1px solid var(--line)', borderRadius: 4, overflow: 'hidden' }}>
                <Placeholder product={p} ratio="1/1" label={false} />
              </div>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14 }}>{p.name}</div>
                <div style={{ fontSize: 11, color: 'var(--fg-mute)', marginTop: 2, fontFamily: 'var(--font-mono)' }}>
                  {p.slug}
                </div>
                {p.tags?.length > 0 && (
                  <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
                    {p.tags.map((t) => (
                      <span key={t} style={tagPill(t)}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)' }}>
                {categories.find((c) => c.slug === p.category)?.name || p.category}
              </div>
              <div style={{ textAlign: 'center' }}>
                <StockBadge stock={p.stock} />
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700 }}>{formatPrice(p.price)}</div>
                {p.oldPrice && (
                  <div style={{ fontSize: 11, color: 'var(--fg-dim)', textDecoration: 'line-through' }}>
                    {formatPrice(p.oldPrice)}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button onClick={() => setEditing(p)} title="Modifier" style={iconAction}>
                  <Icon name="filter" size={13} stroke={1.8} />
                </button>
                <button
                  onClick={() => handleDelete(p)}
                  title="Supprimer"
                  style={{ ...iconAction, color: 'salmon' }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {filtered.length > 0 && (
        <div style={{ marginTop: 12, fontSize: 12, color: 'var(--fg-mute)', textAlign: 'right' }}>
          {filtered.length} sur {products.length} produits
        </div>
      )}
    </div>
  );
}

function PageHeader({ title, sub, noBottom }) {
  return (
    <div style={{ marginBottom: noBottom ? 0 : 24 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
        {title}
      </h1>
      {sub && <div style={{ fontSize: 14, color: 'var(--fg-mute)', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function StockBadge({ stock }) {
  const s = stock ?? 0;
  let bg, fg, label;
  if (s === 0) {
    bg = 'rgba(255,80,80,0.12)'; fg = 'salmon'; label = 'Rupture';
  } else if (s <= 5) {
    bg = 'rgba(245,158,11,0.15)'; fg = '#f59e0b'; label = `Bas · ${s}`;
  } else {
    bg = 'rgba(52,211,153,0.12)'; fg = '#34d399'; label = String(s);
  }
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      padding: '3px 9px',
      background: bg,
      color: fg,
      fontSize: 11,
      fontWeight: 700,
      borderRadius: 4,
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: fg }} />
      {label}
    </span>
  );
}

function tagPill(t) {
  const colors = {
    new:  { bg: 'rgba(90,141,255,0.12)',  fg: '#5a8dff' },
    best: { bg: 'rgba(245,158,11,0.12)',  fg: '#f59e0b' },
    sale: { bg: 'rgba(255,80,80,0.12)',   fg: 'salmon' },
  }[t] || { bg: 'var(--chip-bg)', fg: 'var(--fg-mute)' };
  return {
    fontSize: 10,
    padding: '1px 6px',
    background: colors.bg,
    color: colors.fg,
    borderRadius: 3,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  };
}

const backBtn = {
  background: 'transparent',
  border: 'none',
  color: 'var(--fg-mute)',
  fontSize: 13,
  cursor: 'pointer',
  padding: 0,
  marginBottom: 16,
};

const errBox = {
  padding: '12px 14px',
  background: 'rgba(255,80,80,0.08)',
  border: '1px solid rgba(255,80,80,0.3)',
  color: 'salmon',
  fontSize: 13,
  borderRadius: 6,
  marginBottom: 16,
};

const iconAction = {
  background: 'transparent',
  border: '1px solid var(--line-strong)',
  color: 'var(--fg)',
  width: 28,
  height: 28,
  padding: 0,
  fontSize: 12,
  cursor: 'pointer',
  borderRadius: 6,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};
