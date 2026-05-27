import { useState } from 'react';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { createCategory, updateCategory, deleteCategory } from '../lib/api/categories.js';
import { Icon } from '../components/Icon.jsx';

export function CategoriesTab() {
  const { categories, products, refresh } = useCatalog();
  const [newCat, setNewCat] = useState({ slug: '', name: '', short: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const editable = categories.filter((c) => c.slug !== 'all');

  async function handleCreate(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await createCategory({
        slug: newCat.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: newCat.name,
        short: newCat.short || newCat.name,
      });
      setNewCat({ slug: '', name: '', short: '' });
      await refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleUpdate(slug, patch) {
    try {
      await updateCategory(slug, patch);
      await refresh();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(slug, count) {
    const msg = count > 0
      ? `Supprimer la catégorie "${slug}" ? ${count} produit(s) perdront leur catégorie.`
      : `Supprimer la catégorie "${slug}" ?`;
    if (!confirm(msg)) return;
    try {
      await deleteCategory(slug);
      await refresh();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <div>
      <PageHeader title="Catégories" sub={`${editable.length} catégories au catalogue`} />

      {/* Form */}
      <form
        onSubmit={handleCreate}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr auto',
          gap: 10,
          marginBottom: 24,
          padding: 16,
          background: 'var(--surface)',
          border: '1px solid var(--line)',
          borderRadius: 10,
        }}
      >
        <FieldInput placeholder="slug (ex: claviers)" value={newCat.slug} onChange={(v) => setNewCat({ ...newCat, slug: v })} required />
        <FieldInput placeholder="Nom (ex: Claviers)"   value={newCat.name} onChange={(v) => setNewCat({ ...newCat, name: v })} required />
        <FieldInput placeholder="Nom court (optionnel)" value={newCat.short} onChange={(v) => setNewCat({ ...newCat, short: v })} />
        <button
          type="submit"
          disabled={busy}
          style={{
            background: 'var(--accent)',
            color: 'var(--accent-fg)',
            border: 'none',
            padding: '0 18px',
            fontSize: 13,
            fontWeight: 600,
            cursor: busy ? 'wait' : 'pointer',
            borderRadius: 6,
            whiteSpace: 'nowrap',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          <Icon name="plus" size={14} /> Ajouter
        </button>
      </form>

      {error && <div style={errBox}>{error}</div>}

      {/* Grid of categories */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
        {editable.length === 0 && (
          <div style={{ gridColumn: '1/-1', padding: 60, textAlign: 'center', color: 'var(--fg-mute)', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10 }}>
            Aucune catégorie. Crée la première ci-dessus.
          </div>
        )}
        {editable.map((c) => {
          const count = products.filter((p) => p.category === c.slug).length;
          return (
            <CategoryCard
              key={c.slug}
              cat={c}
              count={count}
              onSave={(patch) => handleUpdate(c.slug, patch)}
              onDelete={() => handleDelete(c.slug, count)}
            />
          );
        })}
      </div>
    </div>
  );
}

function CategoryCard({ cat, count, onSave, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(cat.name);
  const [short, setShort] = useState(cat.short || '');

  return (
    <div style={{ padding: 16, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <code style={{ fontSize: 11, padding: '2px 8px', background: 'var(--bg-soft)', color: 'var(--fg-mute)', borderRadius: 4 }}>
          {cat.slug}
        </code>
        <span style={{ fontSize: 11, color: 'var(--fg-mute)' }}>
          {count} produit{count !== 1 ? 's' : ''}
        </span>
      </div>

      {editing ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <FieldInput placeholder="Nom" value={name} onChange={setName} />
          <FieldInput placeholder="Nom court" value={short} onChange={setShort} />
          <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
            <button
              onClick={() => {
                onSave({ name, short });
                setEditing(false);
              }}
              style={primaryBtn}
            >
              Enregistrer
            </button>
            <button
              onClick={() => {
                setName(cat.name);
                setShort(cat.short || '');
                setEditing(false);
              }}
              style={secondaryBtn}
            >
              Annuler
            </button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, letterSpacing: '-0.01em' }}>
            {cat.name}
          </div>
          {cat.short && cat.short !== cat.name && (
            <div style={{ fontSize: 12, color: 'var(--fg-mute)', marginTop: 2 }}>{cat.short}</div>
          )}
          <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
            <button onClick={() => setEditing(true)} style={secondaryBtn}>Modifier</button>
            <button onClick={onDelete} style={{ ...secondaryBtn, color: 'salmon', borderColor: 'rgba(255,80,80,0.4)' }}>
              Supprimer
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function FieldInput({ value, onChange, placeholder, required }) {
  return (
    <input
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      style={{
        width: '100%',
        background: 'var(--input-bg)',
        color: 'var(--fg)',
        border: '1px solid var(--line-strong)',
        padding: '10px 12px',
        fontSize: 13,
        outline: 'none',
        borderRadius: 6,
        boxSizing: 'border-box',
      }}
    />
  );
}

function PageHeader({ title, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
        {title}
      </h1>
      {sub && <div style={{ fontSize: 14, color: 'var(--fg-mute)', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

const primaryBtn = {
  background: 'var(--accent)',
  color: 'var(--accent-fg)',
  border: 'none',
  padding: '6px 12px',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer',
  borderRadius: 4,
  flex: 1,
};

const secondaryBtn = {
  background: 'transparent',
  border: '1px solid var(--line-strong)',
  color: 'var(--fg)',
  padding: '6px 12px',
  fontSize: 12,
  cursor: 'pointer',
  borderRadius: 4,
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
