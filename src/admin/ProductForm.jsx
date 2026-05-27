import { useState } from 'react';
import { Field } from '../components/Field.jsx';
import { Placeholder } from '../components/Placeholder.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { ImageUploader } from './ImageUploader.jsx';

const SIL_TYPES = ['keyboard', 'mouse', 'headset', 'iem', 'monitor', 'mic', 'mousepad', 'webcam', 'hub'];
const TAG_OPTIONS = ['new', 'best', 'sale'];

function ListEditor({ label, items, onChange, placeholder }) {
  const [draft, setDraft] = useState('');
  const add = () => {
    const v = draft.trim();
    if (!v) return;
    onChange([...items, v]);
    setDraft('');
  };
  const remove = (i) => onChange(items.filter((_, idx) => idx !== i));
  return (
    <div>
      <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>{label}</div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
        {items.map((it, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '4px 10px',
              background: 'var(--chip-bg)',
              border: '1px solid var(--line)',
              borderRadius: 14,
              fontSize: 12,
            }}
          >
            {it}
            <button
              onClick={() => remove(i)}
              style={{ background: 'transparent', border: 'none', color: 'var(--fg-mute)', cursor: 'pointer', padding: 0, fontSize: 14, lineHeight: 1 }}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
          placeholder={placeholder}
          style={{
            flex: 1,
            background: 'var(--input-bg)',
            color: 'var(--fg)',
            border: '1px solid var(--line-strong)',
            padding: '10px 12px',
            fontSize: 13,
            outline: 'none',
            borderRadius: 6,
          }}
        />
        <button
          type="button"
          onClick={add}
          style={{ background: 'var(--surface)', border: '1px solid var(--line-strong)', color: 'var(--fg)', padding: '0 14px', fontSize: 13, cursor: 'pointer', borderRadius: 6 }}
        >
          +
        </button>
      </div>
    </div>
  );
}

function SpecsEditor({ specs, onChange }) {
  const [key, setKey] = useState('');
  const [val, setVal] = useState('');
  const add = () => {
    const k = key.trim();
    const v = val.trim();
    if (!k || !v) return;
    onChange([...specs, [k, v]]);
    setKey('');
    setVal('');
  };
  return (
    <div>
      <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Spécifications</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 8 }}>
        {specs.map(([k, v], i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: 8, alignItems: 'center', fontSize: 13 }}>
            <div style={{ color: 'var(--fg-mute)' }}>{k}</div>
            <div>{v}</div>
            <button
              onClick={() => onChange(specs.filter((_, idx) => idx !== i))}
              style={{ background: 'transparent', border: 'none', color: 'var(--fg-mute)', cursor: 'pointer', fontSize: 14 }}
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: 8 }}>
        <input
          placeholder="Clé"
          value={key}
          onChange={(e) => setKey(e.target.value)}
          style={{ background: 'var(--input-bg)', color: 'var(--fg)', border: '1px solid var(--line-strong)', padding: '10px 12px', fontSize: 13, outline: 'none', borderRadius: 6 }}
        />
        <input
          placeholder="Valeur"
          value={val}
          onChange={(e) => setVal(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), add())}
          style={{ background: 'var(--input-bg)', color: 'var(--fg)', border: '1px solid var(--line-strong)', padding: '10px 12px', fontSize: 13, outline: 'none', borderRadius: 6 }}
        />
        <button
          type="button"
          onClick={add}
          style={{ background: 'var(--surface)', border: '1px solid var(--line-strong)', color: 'var(--fg)', padding: '0 14px', fontSize: 13, cursor: 'pointer', borderRadius: 6 }}
        >
          +
        </button>
      </div>
    </div>
  );
}

const EMPTY = {
  slug: '',
  name: '',
  brand: 'Rayane',
  category: 'keyboards',
  sil: 'keyboard',
  price: 0,
  oldPrice: null,
  tagline: '',
  desc: '',
  color: '#1a1f29',
  color2: '#5a8dff',
  colors: [],
  sizes: ['Unique'],
  tags: [],
  chips: [],
  specs: [],
  images: [],
  stock: 10,
};

export function ProductForm({ initial, onSubmit, onCancel, busy }) {
  const { categories } = useCatalog();
  const [p, setP] = useState({ ...EMPTY, ...(initial || {}) });
  const set = (k, v) => setP((prev) => ({ ...prev, [k]: v }));

  const preview = { ...p, id: 'preview', tagline: p.tagline || '—' };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(p);
      }}
      style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 32 }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <section>
          <h3 style={sectionH}>Identité</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
            <Field label="Nom" val={p.name} onChange={(v) => set('name', v)} />
            <Field label="Slug (URL)" val={p.slug} onChange={(v) => set('slug', v.toLowerCase().replace(/[^a-z0-9]+/g, '-'))} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
            <Field label="Marque" val={p.brand} onChange={(v) => set('brand', v)} />
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Catégorie</div>
              <select
                value={p.category}
                onChange={(e) => set('category', e.target.value)}
                style={selectStyle}
              >
                {categories.filter((c) => c.slug !== 'all').map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <Field label="Tagline (court)" val={p.tagline} onChange={(v) => set('tagline', v)} full />
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Description</div>
            <textarea
              value={p.desc}
              onChange={(e) => set('desc', e.target.value)}
              rows={4}
              style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
            />
          </div>
        </section>

        <section>
          <h3 style={sectionH}>Photos</h3>
          <ImageUploader images={p.images || []} onChange={(v) => set('images', v)} max={5} />
        </section>

        <section>
          <h3 style={sectionH}>Prix & stock</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Prix (DA)</div>
              <input
                type="number"
                min={0}
                value={p.price}
                onChange={(e) => set('price', Number(e.target.value))}
                style={inputStyle}
              />
            </div>
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Ancien prix (barré)</div>
              <input
                type="number"
                min={0}
                value={p.oldPrice || ''}
                onChange={(e) => set('oldPrice', e.target.value ? Number(e.target.value) : null)}
                style={inputStyle}
              />
            </div>
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>
                Stock
                <span style={{ marginLeft: 6, fontSize: 11, color: 'var(--fg-dim)', fontWeight: 400 }}>
                  (unités disponibles)
                </span>
              </div>
              <input
                type="number"
                min={0}
                value={p.stock ?? 0}
                onChange={(e) => set('stock', Number(e.target.value))}
                style={inputStyle}
              />
            </div>
          </div>
        </section>

        <section>
          <h3 style={sectionH}>
            Illustration fallback{' '}
            <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--fg-mute)' }}>
              — utilisée si pas de photo
            </span>
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Type</div>
              <select value={p.sil} onChange={(e) => set('sil', e.target.value)} style={selectStyle}>
                {SIL_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Couleur principale</div>
              <input type="color" value={p.color} onChange={(e) => set('color', e.target.value)} style={{ ...inputStyle, height: 44, padding: 4 }} />
            </div>
            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Couleur accent</div>
              <input type="color" value={p.color2} onChange={(e) => set('color2', e.target.value)} style={{ ...inputStyle, height: 44, padding: 4 }} />
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <ListEditor
              label="Coloris proposés au client (swatches)"
              items={p.colors}
              onChange={(v) => set('colors', v)}
              placeholder="#0c0f15"
            />
          </div>
        </section>

        <section>
          <h3 style={sectionH}>Variantes & tags</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ListEditor label="Variantes / tailles" items={p.sizes} onChange={(v) => set('sizes', v)} placeholder="ANSI, M, L..." />

            <div>
              <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 6, fontWeight: 500 }}>Tags</div>
              <div style={{ display: 'flex', gap: 8 }}>
                {TAG_OPTIONS.map((t) => {
                  const on = p.tags.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() =>
                        set('tags', on ? p.tags.filter((x) => x !== t) : [...p.tags, t])
                      }
                      style={{
                        background: on ? 'var(--accent)' : 'var(--chip-bg)',
                        color: on ? 'var(--accent-fg)' : 'var(--fg)',
                        border: '1px solid ' + (on ? 'var(--accent)' : 'var(--line)'),
                        padding: '6px 14px',
                        fontSize: 12,
                        cursor: 'pointer',
                        borderRadius: 14,
                      }}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <ListEditor label="Chips (badges courts visibles sur la carte)" items={p.chips} onChange={(v) => set('chips', v)} placeholder="Wireless, RGB..." />
          </div>
        </section>

        <section>
          <h3 style={sectionH}>Spécifications techniques</h3>
          <SpecsEditor specs={p.specs} onChange={(v) => set('specs', v)} />
        </section>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 12, borderTop: '1px solid var(--line)' }}>
          <button
            type="button"
            onClick={onCancel}
            style={{ background: 'transparent', border: '1px solid var(--line-strong)', color: 'var(--fg)', padding: '12px 22px', fontSize: 13, cursor: 'pointer', borderRadius: 6 }}
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={busy || !p.name || !p.slug || !p.price}
            style={{
              background: 'var(--accent)',
              color: 'var(--accent-fg)',
              border: 'none',
              padding: '12px 24px',
              fontSize: 13,
              fontWeight: 600,
              cursor: busy ? 'wait' : 'pointer',
              borderRadius: 6,
              opacity: busy || !p.name || !p.slug || !p.price ? 0.6 : 1,
            }}
          >
            {busy ? '...' : initial ? 'Enregistrer' : 'Créer le produit'}
          </button>
        </div>
      </div>

      <aside style={{ position: 'sticky', top: 32, alignSelf: 'flex-start' }}>
        <h3 style={sectionH}>Aperçu</h3>
        <div style={{ border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden' }}>
          <Placeholder product={preview} ratio="4/5" />
        </div>
        <div style={{ marginTop: 10, fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600 }}>
          {p.name || 'Sans nom'}
        </div>
        <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 500 }}>{p.tagline}</div>
        <div style={{ marginTop: 6, fontSize: 18, fontWeight: 700 }}>{p.price ? p.price.toLocaleString('fr-FR') + ' DA' : '—'}</div>
      </aside>
    </form>
  );
}

const sectionH = { fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, margin: '0 0 14px', letterSpacing: '-0.01em' };
const inputStyle = {
  width: '100%',
  background: 'var(--input-bg)',
  color: 'var(--fg)',
  border: '1px solid var(--line-strong)',
  padding: '12px 14px',
  fontFamily: 'var(--font-body)',
  fontSize: 14,
  outline: 'none',
  borderRadius: 6,
  boxSizing: 'border-box',
};
const selectStyle = { ...inputStyle, cursor: 'pointer' };
