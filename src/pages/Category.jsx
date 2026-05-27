import { useState, useMemo } from 'react';
import { Icon } from '../components/Icon.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { FilterGroup } from '../components/FilterGroup.jsx';
import { ListRow } from '../components/ListRow.jsx';
import { PriceRange } from '../components/PriceRange.jsx';
import { Dropdown } from '../components/Dropdown.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { crumbBtn, crumbSep } from '../lib/styles.js';

const PRICE_MIN = 0;
const PRICE_MAX = 250000;

export function Category({ nav, onQuickView, onAdd }) {
  const { products, categories } = useCatalog();

  const [sort, setSort] = useState('relevance');
  const [view, setView] = useState('grid');
  const [filterColors, setFilterColors] = useState([]);
  const [filterChips, setFilterChips] = useState([]);
  const [filterBrands, setFilterBrands] = useState([]);
  const [filterTags, setFilterTags] = useState([]);
  const [priceRange, setPriceRange] = useState([PRICE_MIN, PRICE_MAX]);

  const cat = categories.find((c) => c.slug === nav.slug) || categories[0];

  const allColors  = useMemo(() => Array.from(new Set(products.flatMap((p) => p.colors || []))), [products]);
  const allChips   = useMemo(() => Array.from(new Set(products.flatMap((p) => p.chips || []))), [products]);
  const allBrands  = useMemo(() => Array.from(new Set(products.map((p) => p.brand).filter(Boolean))), [products]);

  const items = useMemo(() => {
    let list = products;
    if (nav.slug && nav.slug !== 'all') list = list.filter((p) => p.category === nav.slug);
    if (nav.filter === 'new')  list = list.filter((p) => p.tags?.includes('new'));
    if (nav.filter === 'best') list = list.filter((p) => p.tags?.includes('best'));
    if (nav.filter === 'sale') list = list.filter((p) => p.tags?.includes('sale'));
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (filterColors.length) list = list.filter((p) => p.colors?.some((c) => filterColors.includes(c)));
    if (filterChips.length)  list = list.filter((p) => p.chips?.some((ch) => filterChips.includes(ch)));
    if (filterBrands.length) list = list.filter((p) => filterBrands.includes(p.brand));
    if (filterTags.length)   list = list.filter((p) => p.tags?.some((t) => filterTags.includes(t)));

    if (sort === 'price-asc')  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'new') list = [...list].sort((a, b) => (b.tags?.includes('new') ? 1 : 0) - (a.tags?.includes('new') ? 1 : 0));

    return list;
  }, [products, nav.slug, nav.filter, priceRange, filterColors, filterChips, filterBrands, filterTags, sort]);

  const titleText =
    nav.filter === 'new'  ? 'Nouveautés.' :
    nav.filter === 'best' ? 'Best Sellers.' :
    nav.filter === 'sale' ? 'Soldes.' :
    cat?.slug === 'all' ? 'Boutique.' : (cat?.name || '') + '.';

  // Active filter chips (above results)
  const activeFilters = [
    ...filterColors.map((c) => ({ key: `color:${c}`, label: 'Couleur', color: c, remove: () => setFilterColors(filterColors.filter((x) => x !== c)) })),
    ...filterChips.map((ch) => ({ key: `chip:${ch}`, label: ch, remove: () => setFilterChips(filterChips.filter((x) => x !== ch)) })),
    ...filterBrands.map((b) => ({ key: `brand:${b}`, label: b, remove: () => setFilterBrands(filterBrands.filter((x) => x !== b)) })),
    ...filterTags.map((t) => ({ key: `tag:${t}`, label: t, remove: () => setFilterTags(filterTags.filter((x) => x !== t)) })),
    ...(priceRange[0] !== PRICE_MIN || priceRange[1] !== PRICE_MAX
      ? [{ key: 'price', label: `Prix ajusté`, remove: () => setPriceRange([PRICE_MIN, PRICE_MAX]) }]
      : []),
  ];

  const clearAll = () => {
    setFilterColors([]);
    setFilterChips([]);
    setFilterBrands([]);
    setFilterTags([]);
    setPriceRange([PRICE_MIN, PRICE_MAX]);
  };

  return (
    <div className="page-enter">
      {/* Page header */}
      <div style={{ padding: '40px 32px 24px', borderBottom: '1px solid var(--line)', background: 'var(--bg-soft)' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <div style={{ fontSize: 13, color: 'var(--fg-mute)' }}>
            <button onClick={() => nav.go({ page: 'home' })} style={crumbBtn}>Accueil</button>
            <span style={crumbSep}>/</span>
            <span>Boutique</span>
            {cat?.slug !== 'all' && (
              <>
                <span style={crumbSep}>/</span>
                <span style={{ color: 'var(--fg)' }}>{cat?.name}</span>
              </>
            )}
            {nav.filter && (
              <>
                <span style={crumbSep}>/</span>
                <span style={{ color: 'var(--accent)' }}>
                  {nav.filter === 'new' ? 'Nouveautés' : nav.filter === 'best' ? 'Best Sellers' : 'Soldes'}
                </span>
              </>
            )}
          </div>
          <h1 style={{ margin: '12px 0 0', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1, letterSpacing: '-0.035em' }}>
            {titleText}
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: 1400, margin: '0 auto', display: 'grid', gridTemplateColumns: '260px 1fr', gap: 32, padding: '24px 32px 48px' }}>
        {/* SIDEBAR */}
        <aside style={{ alignSelf: 'flex-start', position: 'sticky', top: 80 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--fg-mute)', textTransform: 'uppercase' }}>
              Filtres
            </div>
            {activeFilters.length > 0 && (
              <button
                onClick={clearAll}
                style={{ background: 'transparent', border: 'none', color: 'var(--accent)', fontSize: 12, cursor: 'pointer', padding: 0, fontWeight: 600 }}
              >
                Tout effacer
              </button>
            )}
          </div>

          <FilterGroup title="Prix">
            <PriceRange min={PRICE_MIN} max={PRICE_MAX} value={priceRange} onChange={setPriceRange} />
          </FilterGroup>

          <FilterGroup title="Statut" count={filterTags.length}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { v: 'new',  label: 'Nouveautés' },
                { v: 'best', label: 'Best sellers' },
                { v: 'sale', label: 'Soldes' },
              ].map((t) => {
                const on = filterTags.includes(t.v);
                return (
                  <label key={t.v} style={checkboxRow}>
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => setFilterTags(on ? filterTags.filter((x) => x !== t.v) : [...filterTags, t.v])}
                      style={{ accentColor: 'var(--accent)' }}
                    />
                    {t.label}
                  </label>
                );
              })}
            </div>
          </FilterGroup>

          {allBrands.length > 1 && (
            <FilterGroup title="Marque" count={filterBrands.length}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {allBrands.map((b) => {
                  const on = filterBrands.includes(b);
                  return (
                    <label key={b} style={checkboxRow}>
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => setFilterBrands(on ? filterBrands.filter((x) => x !== b) : [...filterBrands, b])}
                        style={{ accentColor: 'var(--accent)' }}
                      />
                      {b}
                    </label>
                  );
                })}
              </div>
            </FilterGroup>
          )}

          <FilterGroup title="Caractéristiques" count={filterChips.length}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {allChips.map((ch) => {
                const on = filterChips.includes(ch);
                return (
                  <button
                    key={ch}
                    onClick={() => setFilterChips(on ? filterChips.filter((x) => x !== ch) : [...filterChips, ch])}
                    style={{
                      background: on ? 'var(--accent)' : 'var(--chip-bg)',
                      color: on ? 'var(--accent-fg)' : 'var(--fg)',
                      border: '1px solid ' + (on ? 'var(--accent)' : 'var(--line)'),
                      padding: '4px 10px',
                      fontSize: 12,
                      cursor: 'pointer',
                      borderRadius: 14,
                    }}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </FilterGroup>

          <FilterGroup title="Couleur" count={filterColors.length}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {allColors.map((c) => {
                const on = filterColors.includes(c);
                return (
                  <button
                    key={c}
                    onClick={() => setFilterColors(on ? filterColors.filter((x) => x !== c) : [...filterColors, c])}
                    title={c}
                    style={{
                      width: 26,
                      height: 26,
                      background: c,
                      borderRadius: '50%',
                      border: on ? '2px solid var(--accent)' : '1px solid var(--line-strong)',
                      cursor: 'pointer',
                      padding: 0,
                      boxShadow: on ? '0 0 0 2px var(--bg)' : 'none',
                    }}
                  />
                );
              })}
            </div>
          </FilterGroup>
        </aside>

        {/* MAIN */}
        <main>
          {/* Toolbar: result count + sort + view */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '4px 0 16px',
              borderBottom: '1px solid var(--line)',
              gap: 16,
            }}
          >
            <div style={{ fontSize: 13, color: 'var(--fg-mute)' }}>
              <strong style={{ color: 'var(--fg)', fontWeight: 600 }}>{items.length}</strong> {items.length > 1 ? 'produits' : 'produit'}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', border: '1px solid var(--line)', borderRadius: 6, overflow: 'hidden' }}>
                {[['grid', 'grid'], ['list', 'list']].map(([v, ic]) => (
                  <button
                    key={v}
                    onClick={() => setView(v)}
                    style={{
                      background: view === v ? 'var(--fg)' : 'transparent',
                      color: view === v ? 'var(--bg)' : 'var(--fg)',
                      border: 'none',
                      padding: '7px 10px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <Icon name={ic} size={14} />
                  </button>
                ))}
              </div>
              <Dropdown
                label="Trier:"
                value={sort}
                onChange={setSort}
                width={210}
                options={[
                  { value: 'relevance',  label: 'Pertinence' },
                  { value: 'new',        label: 'Nouveautés' },
                  { value: 'price-asc',  label: 'Prix croissant' },
                  { value: 'price-desc', label: 'Prix décroissant' },
                ]}
              />
            </div>
          </div>

          {/* Active filter chips */}
          {activeFilters.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '16px 0', borderBottom: '1px solid var(--line)' }}>
              {activeFilters.map((f) => (
                <button
                  key={f.key}
                  onClick={f.remove}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    background: 'var(--surface)',
                    border: '1px solid var(--line-strong)',
                    padding: '5px 10px',
                    fontSize: 12,
                    cursor: 'pointer',
                    borderRadius: 14,
                    color: 'var(--fg)',
                  }}
                >
                  {f.color && (
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: f.color, boxShadow: 'inset 0 0 0 1px var(--line-strong)' }} />
                  )}
                  {f.label}
                  <span style={{ fontSize: 14, lineHeight: 1, color: 'var(--fg-mute)' }}>×</span>
                </button>
              ))}
            </div>
          )}

          {/* Grid */}
          <div style={{ paddingTop: 24 }}>
            {items.length === 0 ? (
              <div style={{ padding: '80px 0', textAlign: 'center' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--fg)', marginBottom: 8, fontWeight: 600 }}>
                  Aucun produit ne correspond.
                </div>
                <div style={{ color: 'var(--fg-mute)' }}>Essayez d'élargir vos filtres.</div>
                {activeFilters.length > 0 && (
                  <button
                    onClick={clearAll}
                    style={{
                      marginTop: 18,
                      background: 'var(--accent)',
                      color: 'var(--accent-fg)',
                      border: 'none',
                      padding: '10px 18px',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'pointer',
                      borderRadius: 6,
                    }}
                  >
                    Effacer les filtres
                  </button>
                )}
              </div>
            ) : view === 'grid' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                {items.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onOpen={() => nav.go({ page: 'product', slug: p.slug })}
                    onQuickView={onQuickView}
                    onAdd={(prod) => onAdd(prod, { size: prod.sizes[0], qty: 1 })}
                  />
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {items.map((p) => (
                  <ListRow
                    key={p.id}
                    product={p}
                    onOpen={() => nav.go({ page: 'product', slug: p.slug })}
                    onQuickView={onQuickView}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

const checkboxRow = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  fontSize: 13,
  color: 'var(--fg)',
  cursor: 'pointer',
};
