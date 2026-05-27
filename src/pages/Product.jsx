import { useState } from 'react';
import { Icon } from '../components/Icon.jsx';
import { Placeholder } from '../components/Placeholder.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { formatPrice } from '../data.js';
import { crumbBtn, crumbSep, qtyBtn } from '../lib/styles.js';

export function Product({ nav, onAdd, onQuickView }) {
  const { products, categories } = useCatalog();
  const product = products.find((p) => p.slug === nav.slug) || products[0];
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('specs');
  const [activeImg, setActiveImg] = useState(0);

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const variant = { ...product, color: product.colors[colorIdx] || product.color };
  const hasPhotos = product.images?.length > 0;
  const thumbCount = hasPhotos ? Math.min(product.images.length, 4) : 4;

  return (
    <div className="page-enter">
      <div style={{ padding: '24px 32px 0', fontSize: 13, color: 'var(--fg-mute)' }}>
        <button onClick={() => nav.go({ page: 'home' })} style={crumbBtn}>Accueil</button>
        <span style={crumbSep}>/</span>
        <button onClick={() => nav.go({ page: 'category', slug: product.category })} style={crumbBtn}>
          {categories.find((c) => c.slug === product.category)?.name || ''}
        </button>
        <span style={crumbSep}>/</span>
        <span style={{ color: 'var(--fg)' }}>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, padding: '24px 32px 48px' }}>
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: 14 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {Array.from({ length: thumbCount }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  style={{
                    aspectRatio: '1/1',
                    background: 'var(--surface)',
                    border: i === activeImg ? '2px solid var(--accent)' : '1px solid var(--line)',
                    padding: 0,
                    cursor: 'pointer',
                    overflow: 'hidden',
                    borderRadius: 4,
                  }}
                >
                  <Placeholder
                    product={{ ...variant, tagline: '' }}
                    ratio="1/1"
                    label={false}
                    hoverShift={!hasPhotos && i % 2 === 0}
                    imageIndex={hasPhotos ? i : 0}
                  />
                </button>
              ))}
            </div>
            <div style={{ border: '1px solid var(--line)', borderRadius: 8, overflow: 'hidden' }}>
              <Placeholder product={variant} ratio="4/5" big imageIndex={activeImg} />
            </div>
          </div>
        </div>

        <div style={{ paddingTop: 14, position: 'sticky', top: 90, alignSelf: 'flex-start' }}>
          <div style={{ fontSize: 13, color: 'var(--fg-mute)' }}>{product.brand}</div>
          <div style={{ fontSize: 13, color: 'var(--accent)', marginTop: 4, fontWeight: 600 }}>{product.tagline}</div>
          <h1 style={{ margin: '10px 0 0', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: 1.05, letterSpacing: '-0.03em' }}>
            {product.name}
          </h1>

          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 1, color: 'var(--accent)' }}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Icon key={i} name="star" size={13} stroke={1.2} />
              ))}
            </div>
            <span style={{ fontSize: 13, color: 'var(--fg-mute)' }}>4,8 — 124 avis</span>
          </div>

          <div style={{ marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 12 }}>
            {product.oldPrice && (
              <span style={{ fontSize: 15, color: 'var(--fg-dim)', textDecoration: 'line-through' }}>{formatPrice(product.oldPrice)}</span>
            )}
            <span style={{ fontSize: 28, color: 'var(--fg)', fontWeight: 700 }}>{formatPrice(product.price)}</span>
            <span style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--accent)' }} /> En stock
            </span>
          </div>

          {product.chips && (
            <div style={{ marginTop: 16, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {product.chips.map((ch) => (
                <span
                  key={ch}
                  style={{
                    fontSize: 12,
                    padding: '4px 10px',
                    borderRadius: 14,
                    background: 'var(--chip-bg)',
                    color: 'var(--fg)',
                    border: '1px solid var(--line)',
                  }}
                >
                  {ch}
                </span>
              ))}
            </div>
          )}

          <div style={{ marginTop: 24 }}>
            <div style={{ fontSize: 13, color: 'var(--fg-mute)', marginBottom: 10, fontWeight: 600 }}>Coloris</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {product.colors.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setColorIdx(i)}
                  style={{
                    width: 32,
                    height: 32,
                    background: c,
                    borderRadius: '50%',
                    border: i === colorIdx ? '2px solid var(--accent)' : '1px solid var(--line-strong)',
                    boxShadow: i === colorIdx ? '0 0 0 3px var(--bg)' : 'none',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>

          {product.sizes.length > 1 && (
            <div style={{ marginTop: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ fontSize: 13, color: 'var(--fg-mute)', fontWeight: 600 }}>Variante</div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    style={{
                      background: size === s ? 'var(--accent)' : 'var(--surface)',
                      color: size === s ? 'var(--accent-fg)' : 'var(--fg)',
                      border: '1px solid ' + (size === s ? 'var(--accent)' : 'var(--line-strong)'),
                      padding: '10px 16px',
                      minWidth: 50,
                      fontSize: 13,
                      cursor: 'pointer',
                      borderRadius: 6,
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ marginTop: 28, display: 'flex', gap: 10 }}>
            <div style={{ display: 'flex', border: '1px solid var(--line-strong)' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ ...qtyBtn, width: 44, height: 52 }}>
                <Icon name="minus" size={14} />
              </button>
              <span style={{ width: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ ...qtyBtn, width: 44, height: 52 }}>
                <Icon name="plus" size={14} />
              </button>
            </div>
            <button
              onClick={() => onAdd(product, { size: size || product.sizes[0], qty })}
              style={{
                flex: 1,
                background: 'var(--accent)',
                color: 'var(--accent-fg)',
                border: 'none',
                padding: '0 26px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                borderRadius: 8,
              }}
            >
              Ajouter au panier — {formatPrice(product.price * qty)}
            </button>
            <button title="Favoris" style={{ background: 'var(--surface)', border: '1px solid var(--line-strong)', color: 'var(--fg)', width: 52, height: 52, padding: 0, cursor: 'pointer' }}>
              <Icon name="heart" size={18} />
            </button>
          </div>

          <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { i: 'truck',  t: 'Livraison 24-48h',  s: '58 wilayas' },
              { i: 'wallet', t: 'Paiement livraison',s: 'Aucun acompte' },
              { i: 'shield', t: 'Garantie 24 mois',  s: 'Service local' },
              { i: 'chat',   t: 'Support 7j/7',      s: 'WhatsApp & call' },
            ].map((it, i) => (
              <div key={i} style={{ padding: '10px 12px', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface)' }}>
                <div style={{ color: 'var(--accent)' }}>
                  <Icon name={it.i} size={18} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{it.t}</div>
                  <div style={{ fontSize: 10, color: 'var(--fg-mute)' }}>{it.s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section style={{ padding: '48px 32px 0', borderTop: '1px solid var(--line)', background: 'var(--bg-soft)' }}>
        <div style={{ display: 'flex', gap: 24, borderBottom: '1px solid var(--line)', marginBottom: 24 }}>
          {[
            ['specs', 'Spécifications'],
            ['desc',  'Description'],
            ['ship',  'Livraison & garantie'],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              style={{
                background: 'transparent',
                border: 'none',
                color: tab === k ? 'var(--fg)' : 'var(--fg-mute)',
                padding: '14px 0',
                fontSize: 14,
                fontWeight: 600,
                borderBottom: tab === k ? '2px solid var(--accent)' : '2px solid transparent',
                marginBottom: -1,
                cursor: 'pointer',
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <div style={{ paddingBottom: 48 }}>
          {tab === 'specs' && product.specs && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 0, maxWidth: 920, border: '1px solid var(--line)' }}>
              {product.specs.map(([k, v], i) => (
                <div
                  key={k}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '180px 1fr',
                    padding: '14px 18px',
                    borderBottom: i < product.specs.length - 2 ? '1px solid var(--line)' : 'none',
                    borderRight: i % 2 === 0 ? '1px solid var(--line)' : 'none',
                    background: 'var(--surface)',
                  }}
                >
                  <div style={{ fontSize: 13, color: 'var(--fg-mute)', fontWeight: 500 }}>{k}</div>
                  <div style={{ fontSize: 13, color: 'var(--fg)' }}>{v}</div>
                </div>
              ))}
            </div>
          )}
          {tab === 'desc' && (
            <div style={{ maxWidth: 720, lineHeight: 1.75, color: 'var(--fg)', fontSize: 15 }}>
              <p style={{ marginTop: 0 }}>{product.desc}</p>
              <p style={{ color: 'var(--fg-mute)' }}>
                Tous nos produits sont testés en atelier avant expédition. Si vous avez un doute, contactez notre support technique — nous répondons en moins d'une heure.
              </p>
            </div>
          )}
          {tab === 'ship' && (
            <div style={{ maxWidth: 720, lineHeight: 1.75, color: 'var(--fg)', fontSize: 15 }}>
              <p style={{ marginTop: 0 }}>
                <strong>Livraison —</strong> 24 à 48h pour Alger et grandes villes, 2 à 5 jours pour les autres wilayas. Gratuite dès 15 000 DA.
              </p>
              <p>
                <strong>Paiement à la livraison —</strong> Espèces uniquement. Aucun acompte demandé.
              </p>
              <p>
                <strong>Garantie —</strong> 24 mois constructeur, traitée localement par notre service après-vente. Échange ou réparation gratuite.
              </p>
              <p>
                <strong>Retour —</strong> 14 jours pour changer d'avis, produit non utilisé dans son emballage d'origine.
              </p>
            </div>
          )}
        </div>
      </section>

      <section style={{ padding: '48px 32px 0', borderTop: '1px solid var(--line)' }}>
        <SectionHeader title="Compléter le setup" sub="— ASSORTIMENTS" />
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
          {related.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onOpen={() => nav.go({ page: 'product', slug: p.slug })}
              onQuickView={onQuickView}
              onAdd={(prod) => onAdd(prod, { size: prod.sizes[0], qty: 1 })}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
