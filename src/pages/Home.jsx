import { useState, useEffect } from 'react';
import { Icon } from '../components/Icon.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { SectionHeader } from '../components/SectionHeader.jsx';
import { HeroProductStage } from '../components/HeroProductStage.jsx';
import { BigProductHero } from '../components/BigProductHero.jsx';
import { EditBanner } from '../components/EditBanner.jsx';
import { CategoryCard } from '../components/CategoryCard.jsx';
import { Marquee } from '../layout/Marquee.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { HERO_SLIDES, VALUE_PROPS } from '../data.js';

export function Home({ nav, onQuickView, onAdd, onStyleFinder }) {
  const { products, categories } = useCatalog();
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 7000);
    return () => clearInterval(t);
  }, []);

  const newDrop = products.filter((p) => p.tags?.includes('new')).slice(0, 8);
  const bestSellers = products.filter((p) => p.tags?.includes('best')).slice(0, 8);
  // Find hero product by slug or fallback to first product
  const heroSlide = HERO_SLIDES[slide];
  const heroProduct = products.find((p) => p.slug === heroSlide.ctaLink?.slug) || products[0];
  const editKeyboard = products.find((p) => p.category === 'keyboards') || products[0];
  const editMouse = products.find((p) => p.category === 'mice') || products[0];
  const vectorPro = products.find((p) => p.slug === 'vector-pro-wireless') || products[0];

  return (
    <div className="page-enter">
      {/* ===== HERO ===== */}
      <section style={{ background: 'var(--bg-soft)', position: 'relative', overflow: 'hidden', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', minHeight: 560 }}>
          <div style={{ padding: '72px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', borderRight: '1px solid var(--line)' }}>
            {HERO_SLIDES.map((s, i) => (
              <div
                key={s.id}
                style={{
                  position: i === slide ? 'relative' : 'absolute',
                  inset: i === slide ? 'auto' : '72px 64px',
                  opacity: i === slide ? 1 : 0,
                  pointerEvents: i === slide ? 'auto' : 'none',
                  transform: i === slide ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all .7s cubic-bezier(.2,.7,.2,1)',
                }}
              >
                <div style={{ fontSize: 13, color: 'var(--accent)', marginBottom: 14, fontWeight: 600 }}>{s.eyebrow}</div>
                <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(48px, 6vw, 92px)', lineHeight: 0.98, letterSpacing: '-0.035em', whiteSpace: 'pre-line' }}>
                  {s.title}
                </h1>
                <p style={{ marginTop: 22, color: 'var(--fg-mute)', maxWidth: 460, lineHeight: 1.65, fontSize: 15 }}>{s.subtitle}</p>
                <div style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {s.badge.map((b) => (
                    <span
                      key={b}
                      style={{
                        fontSize: 12,
                        padding: '5px 11px',
                        borderRadius: 20,
                        background: 'var(--surface)',
                        border: '1px solid var(--line)',
                        color: 'var(--fg)',
                        fontWeight: 500,
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
                  <button
                    onClick={() => {
                      if (s.ctaLink.type === 'product') nav.go({ page: 'product', slug: s.ctaLink.slug });
                      else nav.go({ page: 'category', slug: s.ctaLink.slug });
                    }}
                    style={{
                      background: 'var(--accent)',
                      color: 'var(--accent-fg)',
                      border: 'none',
                      padding: '14px 24px',
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      borderRadius: 8,
                    }}
                  >
                    {s.cta} <Icon name="arrow" size={14} />
                  </button>
                  <button
                    onClick={onStyleFinder}
                    style={{
                      background: 'var(--surface)',
                      color: 'var(--fg)',
                      border: '1px solid var(--line-strong)',
                      padding: '15px 22px',
                      fontSize: 14,
                      fontWeight: 500,
                      cursor: 'pointer',
                      borderRadius: 8,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <Icon name="sparkle" size={14} /> Trouvez votre setup
                  </button>
                </div>
              </div>
            ))}
            <div style={{ marginTop: 42, display: 'flex', gap: 8, alignItems: 'center' }}>
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  style={{
                    width: i === slide ? 38 : 22,
                    height: 2,
                    background: i === slide ? 'var(--accent)' : 'var(--line-strong)',
                    border: 'none',
                    padding: 0,
                    transition: 'width .3s, background .3s',
                    cursor: 'pointer',
                  }}
                />
              ))}
              <span style={{ marginLeft: 14, fontSize: 12, color: 'var(--fg-mute)' }}>
                {String(slide + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div style={{ position: 'relative', overflow: 'hidden' }}>
            <HeroProductStage product={heroProduct} key={heroProduct.id} />
          </div>
        </div>
      </section>

      <Marquee
        items={[
          'NOUVEAU ARC 75 — DISPO MAINTENANT',
          'LIVRAISON GRATUITE > 15K DA',
          '24 MOIS DE GARANTIE',
          'PAIEMENT À LA LIVRAISON',
          'SUPPORT 7J/7',
          'CIB · EDAHABIA',
        ]}
      />

      {/* ===== CATEGORY GRID ===== */}
      <section style={{ padding: '72px 32px 0' }}>
        <SectionHeader title="Par catégorie" sub="Trouvez votre périphérique" />
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {categories.filter((c) => c.slug !== 'all').slice(0, 8).map((c) => (
            <CategoryCard key={c.slug} cat={c} onClick={() => nav.go({ page: 'category', slug: c.slug })} />
          ))}
        </div>
      </section>

      {/* ===== NEW DROP ===== */}
      <section style={{ padding: '80px 32px 0' }}>
        <SectionHeader
          title="Nouveautés"
          sub="— JUST DROPPED"
          link="Voir tout"
          onLink={() => nav.go({ page: 'category', slug: 'all', filter: 'new' })}
        />
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {newDrop.slice(0, 4).map((p) => (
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

      {/* ===== EDITORIAL CALLOUT ===== */}
      <section style={{ marginTop: 80, background: 'var(--surface-inv)', color: 'var(--fg-inv)', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', minHeight: 480 }}>
          <div style={{ padding: '80px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 13, color: 'var(--accent)', fontWeight: 600 }}>Notre best-seller</div>
            <h2 style={{ margin: '18px 0 0', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(40px, 5vw, 72px)', lineHeight: 0.98, letterSpacing: '-0.035em' }}>
              La performance,<br />chiffrée.
            </h2>
            <p style={{ marginTop: 22, maxWidth: 520, color: 'rgba(255,255,255,0.7)', lineHeight: 1.65, fontSize: 15 }}>
              Chaque spec a été choisie pour vous donner un avantage mesurable. Pas de marketing, des chiffres.
            </p>
            <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid rgba(255,255,255,0.12)' }}>
              {[
                ['26K', 'DPI max'],
                ['8K Hz', 'Polling'],
                ['55 g', 'Poids'],
                ['90 h', 'Autonomie'],
              ].map(([n, l], i) => (
                <div key={i} style={{ padding: '22px 22px', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.12)' : 'none' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 'clamp(28px, 3vw, 44px)', color: 'var(--accent)', letterSpacing: '-0.02em' }}>{n}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 36 }}>
              <button
                onClick={() => nav.go({ page: 'product', slug: vectorPro.slug })}
                style={{ background: 'var(--accent)', color: 'var(--accent-fg)', border: 'none', padding: '14px 24px', fontSize: 14, fontWeight: 600, cursor: 'pointer', borderRadius: 8 }}
              >
                Voir la fiche complète →
              </button>
            </div>
          </div>
          <div style={{ position: 'relative', background: 'rgba(255,255,255,0.02)', overflow: 'hidden' }}>
            <BigProductHero product={vectorPro} />
          </div>
        </div>
      </section>

      {/* ===== BEST SELLERS ===== */}
      <section style={{ padding: '80px 32px 0' }}>
        <SectionHeader
          title="Best Sellers"
          sub="— LES PLUS CHOISIS"
          link="Voir tout"
          onLink={() => nav.go({ page: 'category', slug: 'all', filter: 'best' })}
        />
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {bestSellers.slice(0, 4).map((p) => (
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

      {/* ===== EDITS ===== */}
      <section style={{ padding: '80px 32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <EditBanner
            eyebrow="EDIT • PRODUCTIVITY"
            title={"Travaillez\nplus longtemps."}
            cta="Voir l'edit productivité"
            product={editKeyboard}
            onClick={() => nav.go({ page: 'category', slug: 'keyboards' })}
            bg="var(--bg-soft)"
          />
          <EditBanner
            eyebrow="EDIT • ESPORTS"
            title={"Le matos\ndes pros."}
            cta="Voir l'edit esports"
            product={editMouse}
            onClick={() => nav.go({ page: 'category', slug: 'mice' })}
            bg="var(--surface-inv)"
            inv
          />
        </div>
      </section>

      {/* ===== VALUE PROPS ===== */}
      <section style={{ padding: '80px 32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: '1px solid var(--line)', background: 'var(--surface)' }}>
          {VALUE_PROPS.map((v, i) => (
            <div key={i} style={{ padding: '30px 28px', borderRight: i < 3 ? '1px solid var(--line)' : 'none', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 42, height: 42, border: '1px solid var(--line-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                <Icon name={v.icon} size={20} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em' }}>{v.title}</div>
                <div style={{ marginTop: 4, fontSize: 13, color: 'var(--fg-mute)' }}>{v.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== BRAND STRIP ===== */}
      <section style={{ padding: '72px 32px 0' }}>
        <SectionHeader title="Pour qui ?" sub="Notre catalogue" />
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 0, border: '1px solid var(--line)' }}>
          {[
            { icon: 'bolt',    title: 'Gamers',        sub: 'Souris 8K Hz, claviers TKL, casques 7.1',         cat: 'mice' },
            { icon: 'chip',    title: 'Créatifs',      sub: 'Écrans OLED 4K, micros studio, casques open-back', cat: 'monitors' },
            { icon: 'package', title: 'Pro & Office',  sub: 'Setup ergonomique, silencieux, multi-device',     cat: 'accessories' },
          ].map((p, i) => (
            <button
              key={i}
              onClick={() => nav.go({ page: 'category', slug: p.cat })}
              style={{
                background: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                padding: '36px 32px',
                borderRight: i < 2 ? '1px solid var(--line)' : 'none',
                color: 'var(--fg)',
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ color: 'var(--accent)' }}>
                <Icon name={p.icon} size={28} stroke={1.4} />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>{p.title}</div>
                <div style={{ marginTop: 6, fontSize: 14, color: 'var(--fg-mute)', lineHeight: 1.6 }}>{p.sub}</div>
              </div>
              <div style={{ marginTop: 'auto', fontSize: 14, color: 'var(--accent)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Explorer <Icon name="arrow" size={14} />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
