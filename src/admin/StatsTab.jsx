import { useEffect, useState, useMemo } from 'react';
import { listOrders } from '../lib/api/orders.js';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { formatPrice } from '../data.js';
import { Icon } from '../components/Icon.jsx';
import { Placeholder } from '../components/Placeholder.jsx';

const STATUS = {
  pending:   { label: 'En attente', color: '#f59e0b' },
  shipped:   { label: 'Expédiée',   color: '#5a8dff' },
  delivered: { label: 'Livrée',     color: '#34d399' },
  cancelled: { label: 'Annulée',    color: '#94a3b8' },
};

function greeting() {
  const h = new Date().getHours();
  if (h < 6)  return 'Bonne nuit';
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

function relativeTime(date) {
  const diff = (Date.now() - new Date(date).getTime()) / 1000;
  if (diff < 60)        return 'à l\'instant';
  if (diff < 3600)      return `il y a ${Math.floor(diff / 60)} min`;
  if (diff < 86400)     return `il y a ${Math.floor(diff / 3600)}h`;
  if (diff < 86400 * 7) return `il y a ${Math.floor(diff / 86400)}j`;
  return new Date(date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });
}

export function StatsTab({ onJump, user }) {
  const { products } = useCatalog();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listOrders().then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => {
    const valid = orders.filter((o) => o.status !== 'cancelled');

    const now = Date.now();
    const todayStart = new Date().setHours(0, 0, 0, 0);
    const last7Start = now - 7 * 86400000;
    const prev7Start = now - 14 * 86400000;

    const today    = valid.filter((o) => new Date(o.created_at).getTime() >= todayStart);
    const last7    = valid.filter((o) => new Date(o.created_at).getTime() >= last7Start);
    const prev7    = valid.filter((o) => {
      const t = new Date(o.created_at).getTime();
      return t >= prev7Start && t < last7Start;
    });

    const revenueToday = today.reduce((s, o) => s + o.total, 0);
    const revenueWeek  = last7.reduce((s, o) => s + o.total, 0);
    const revenuePrev  = prev7.reduce((s, o) => s + o.total, 0);
    const weekDelta    = revenuePrev > 0 ? Math.round(((revenueWeek - revenuePrev) / revenuePrev) * 100) : null;

    const totalRevenue = valid.reduce((s, o) => s + o.total, 0);
    const avgBasket = valid.length ? Math.round(totalRevenue / valid.length) : 0;

    const byStatus = {
      pending:   orders.filter((o) => o.status === 'pending').length,
      shipped:   orders.filter((o) => o.status === 'shipped').length,
      delivered: orders.filter((o) => o.status === 'delivered').length,
      cancelled: orders.filter((o) => o.status === 'cancelled').length,
    };

    const days = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(now - (6 - i) * 86400000);
      const dayStart = new Date(d).setHours(0, 0, 0, 0);
      const dayEnd = dayStart + 86400000;
      const dayOrders = valid.filter((o) => {
        const t = new Date(o.created_at).getTime();
        return t >= dayStart && t < dayEnd;
      });
      return {
        date: d,
        label: d.toLocaleDateString('fr-FR', { weekday: 'short' }).slice(0, 3),
        revenue: dayOrders.reduce((s, o) => s + o.total, 0),
        count: dayOrders.length,
      };
    });

    const productSales = {};
    valid.forEach((o) => {
      (o.items || []).forEach((it) => {
        const key = it.slug || it.product_id;
        if (!productSales[key]) productSales[key] = { name: it.name, slug: it.slug, qty: 0, revenue: 0 };
        productSales[key].qty += it.qty;
        productSales[key].revenue += it.price * it.qty;
      });
    });
    const topProducts = Object.values(productSales).sort((a, b) => b.qty - a.qty).slice(0, 5);

    const lowStock = products.filter((p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) <= 5);
    const outOfStock = products.filter((p) => (p.stock ?? 0) === 0);

    return {
      revenueToday, ordersToday: today.length,
      revenueWeek, weekDelta,
      totalRevenue, totalOrders: valid.length, avgBasket,
      byStatus, days, topProducts, lowStock, outOfStock,
      recentOrders: [...orders].slice(0, 6),
    };
  }, [orders, products]);

  if (loading) return <div style={{ padding: 80, textAlign: 'center', color: 'var(--fg-mute)' }}>Chargement...</div>;

  return (
    <div>
      {/* Welcome header */}
      <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            {greeting()}.
          </h1>
          <div style={{ fontSize: 14, color: 'var(--fg-mute)', marginTop: 6 }}>
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
            <span style={{ marginLeft: 14, color: 'var(--fg-dim)' }}>·</span>
            <span style={{ marginLeft: 14 }}>
              <strong style={{ color: 'var(--fg)', fontWeight: 600 }}>{stats.ordersToday}</strong> commande{stats.ordersToday !== 1 ? 's' : ''} aujourd'hui
              <span style={{ color: 'var(--fg-dim)', margin: '0 8px' }}>·</span>
              <strong style={{ color: 'var(--fg)', fontWeight: 600 }}>{formatPrice(stats.revenueToday)}</strong>
            </span>
          </div>
        </div>
        <QuickActions onJump={onJump} />
      </div>

      {/* Alerts */}
      {(stats.lowStock.length > 0 || stats.outOfStock.length > 0 || stats.byStatus.pending > 0) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
          {stats.byStatus.pending > 0 && (
            <Alert
              color="#5a8dff"
              icon="package"
              text={<><strong>{stats.byStatus.pending}</strong> commande{stats.byStatus.pending > 1 ? 's' : ''} en attente à traiter</>}
              cta="Voir"
              onClick={() => onJump?.('orders')}
            />
          )}
          {stats.outOfStock.length > 0 && (
            <Alert
              color="salmon"
              icon="package"
              text={<><strong>{stats.outOfStock.length}</strong> produit{stats.outOfStock.length > 1 ? 's' : ''} en rupture de stock</>}
              cta="Réapprovisionner"
              onClick={() => onJump?.('products')}
            />
          )}
          {stats.lowStock.length > 0 && (
            <Alert
              color="#f59e0b"
              icon="bolt"
              text={<><strong>{stats.lowStock.length}</strong> produit{stats.lowStock.length > 1 ? 's' : ''} avec stock faible (≤5)</>}
              cta="Voir"
              onClick={() => onJump?.('products')}
            />
          )}
        </div>
      )}

      {/* KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
        <Stat label="CA total" value={formatPrice(stats.totalRevenue)} icon="bolt" accent />
        <Stat
          label="CA 7 jours"
          value={formatPrice(stats.revenueWeek)}
          icon="package"
          delta={stats.weekDelta}
        />
        <Stat label="Commandes" value={stats.totalOrders} icon="truck" sub={`${stats.byStatus.pending} en attente`} />
        <Stat label="Panier moyen" value={formatPrice(stats.avgBasket)} icon="wallet" />
      </div>

      {/* Row 1: revenue chart + status */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16, marginBottom: 16 }}>
        <Card title="Chiffre d'affaires — 7 derniers jours">
          <RevenueChart days={stats.days} />
        </Card>
        <Card title="Pipeline commandes">
          <StatusBreakdown byStatus={stats.byStatus} total={orders.length} onJump={() => onJump?.('orders')} />
        </Card>
      </div>

      {/* Row 2: recent orders + top products */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <Card
          title="Activité récente"
          action={orders.length > 0 ? <CardAction onClick={() => onJump?.('orders')}>Toutes les commandes</CardAction> : null}
        >
          {stats.recentOrders.length === 0 ? (
            <EmptyState icon="truck" label="Aucune commande pour l'instant." />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {stats.recentOrders.map((o, i) => {
                const s = STATUS[o.status] || STATUS.pending;
                return (
                  <div
                    key={o.id}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '8px 1fr auto auto',
                      gap: 12,
                      padding: '11px 0',
                      borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>
                        {o.customer_name} · <span style={{ color: 'var(--fg-mute)', fontWeight: 400 }}>{o.items?.length || 0} article{(o.items?.length || 0) > 1 ? 's' : ''}</span>
                      </div>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-mute)' }}>#{o.order_number}</div>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{relativeTime(o.created_at)}</div>
                    <div style={{ fontWeight: 700, fontSize: 14, minWidth: 90, textAlign: 'right' }}>{formatPrice(o.total)}</div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card title="Top produits" action={stats.topProducts.length > 0 ? <CardAction onClick={() => onJump?.('products')}>Catalogue</CardAction> : null}>
          {stats.topProducts.length === 0 ? (
            <EmptyState icon="package" label="Pas encore de ventes." />
          ) : (
            <div>
              {stats.topProducts.map((p, i) => {
                const maxQty = stats.topProducts[0].qty;
                const dbProduct = products.find((x) => x.slug === p.slug);
                return (
                  <div key={i} style={{ padding: '10px 0', borderTop: i === 0 ? 'none' : '1px solid var(--line)', display: 'grid', gridTemplateColumns: '36px 1fr auto', gap: 10, alignItems: 'center' }}>
                    {dbProduct ? (
                      <div style={{ width: 36, height: 36, border: '1px solid var(--line)', borderRadius: 4, overflow: 'hidden' }}>
                        <Placeholder product={dbProduct} ratio="1/1" label={false} />
                      </div>
                    ) : <div />}
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                      <div style={{ height: 3, background: 'var(--line)', borderRadius: 999, overflow: 'hidden', marginTop: 6 }}>
                        <div style={{ height: '100%', width: `${(p.qty / maxQty) * 100}%`, background: 'var(--accent)', borderRadius: 999 }} />
                      </div>
                    </div>
                    <span style={{ fontWeight: 700, fontSize: 13 }}>{p.qty}</span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

function QuickActions({ onJump }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <button
        onClick={() => onJump?.('products')}
        style={{
          background: 'var(--accent)',
          color: 'var(--accent-fg)',
          border: 'none',
          padding: '10px 16px',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          borderRadius: 8,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <Icon name="plus" size={14} />
        Nouveau produit
      </button>
      <button
        onClick={() => onJump?.('orders')}
        style={{
          background: 'transparent',
          color: 'var(--fg)',
          border: '1px solid var(--line-strong)',
          padding: '10px 16px',
          fontSize: 13,
          fontWeight: 600,
          cursor: 'pointer',
          borderRadius: 8,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <Icon name="truck" size={14} />
        Commandes
      </button>
    </div>
  );
}

function Alert({ color, icon, text, cta, onClick }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '12px 16px',
        background: 'var(--surface)',
        border: '1px solid var(--line)',
        borderLeft: `3px solid ${color}`,
        borderRadius: 8,
      }}
    >
      <span style={{ color, display: 'inline-flex' }}>
        <Icon name={icon} size={18} />
      </span>
      <div style={{ flex: 1, fontSize: 13 }}>{text}</div>
      {cta && (
        <button
          onClick={onClick}
          style={{
            background: 'transparent',
            border: 'none',
            color,
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            padding: 0,
          }}
        >
          {cta} →
        </button>
      )}
    </div>
  );
}

function Stat({ label, value, icon, accent, delta, sub }) {
  const deltaColor = delta == null ? null : delta >= 0 ? '#34d399' : 'salmon';
  return (
    <div style={{ padding: 20, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
        <span style={{ fontSize: 12, color: 'var(--fg-mute)', fontWeight: 500 }}>{label}</span>
        <div
          style={{
            width: 28, height: 28,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: accent ? 'var(--accent)' : 'var(--fg-mute)',
            background: accent ? 'rgba(90,141,255,0.1)' : 'var(--bg-soft)',
            borderRadius: 6,
          }}
        >
          <Icon name={icon} size={14} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em', color: accent ? 'var(--accent)' : 'var(--fg)', lineHeight: 1 }}>
          {value}
        </div>
        {delta != null && (
          <span style={{ fontSize: 11, color: deltaColor, fontWeight: 700 }}>
            {delta >= 0 ? '↑' : '↓'} {Math.abs(delta)}%
          </span>
        )}
      </div>
      {sub && <div style={{ marginTop: 6, fontSize: 11, color: 'var(--fg-mute)' }}>{sub}</div>}
    </div>
  );
}

function Card({ title, action, children }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 12, padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--fg-mute)', margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {title}
        </h3>
        {action}
      </div>
      {children}
    </div>
  );
}

function CardAction({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{ background: 'transparent', border: 'none', color: 'var(--accent)', fontSize: 12, fontWeight: 600, cursor: 'pointer', padding: 0 }}
    >
      {children} →
    </button>
  );
}

function EmptyState({ icon, label }) {
  return (
    <div style={{ padding: '36px 0', textAlign: 'center', color: 'var(--fg-mute)' }}>
      <div style={{ marginBottom: 8, opacity: 0.5 }}><Icon name={icon} size={26} stroke={1.2} /></div>
      <div style={{ fontSize: 13 }}>{label}</div>
    </div>
  );
}

function RevenueChart({ days }) {
  const max = Math.max(...days.map((d) => d.revenue), 1);
  const total = days.reduce((s, d) => s + d.revenue, 0);
  return (
    <div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 4 }}>
        {formatPrice(total)}
      </div>
      <div style={{ fontSize: 12, color: 'var(--fg-mute)', marginBottom: 20 }}>total sur 7 jours</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6, alignItems: 'end', height: 120 }}>
        {days.map((d, i) => {
          const h = max > 0 ? (d.revenue / max) * 100 : 0;
          const hasData = d.revenue > 0;
          return (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: 6 }}>
              <div
                title={`${d.revenue ? formatPrice(d.revenue) : 'Aucune vente'} — ${d.count} commande(s)`}
                style={{
                  width: '100%',
                  height: hasData ? `${h}%` : 6,
                  minHeight: hasData ? 4 : 6,
                  background: hasData ? 'var(--accent)' : 'var(--line)',
                  borderRadius: 4,
                  transition: 'height .3s',
                }}
              />
              <div style={{ fontSize: 10, color: 'var(--fg-mute)', textTransform: 'uppercase' }}>{d.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusBreakdown({ byStatus, total, onJump }) {
  if (total === 0) return <EmptyState icon="truck" label="Aucune commande." />;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {Object.entries(STATUS).map(([key, s]) => {
        const n = byStatus[key];
        const pct = total ? Math.round((n / total) * 100) : 0;
        return (
          <button
            key={key}
            onClick={onJump}
            style={{ background: 'transparent', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer', width: '100%' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                {s.label}
              </span>
              <span style={{ fontWeight: 600, fontSize: 13 }}>
                {n} <span style={{ color: 'var(--fg-mute)', fontWeight: 400, fontSize: 11 }}>· {pct}%</span>
              </span>
            </div>
            <div style={{ height: 4, background: 'var(--line)', borderRadius: 999, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: pct + '%', background: s.color, borderRadius: 999, transition: 'width .3s' }} />
            </div>
          </button>
        );
      })}
    </div>
  );
}
