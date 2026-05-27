import { useEffect, useState, useMemo } from 'react';
import { listOrders, updateOrderStatus, deleteOrder } from '../lib/api/orders.js';
import { formatPrice } from '../data.js';
import { Dropdown } from '../components/Dropdown.jsx';
import { Icon } from '../components/Icon.jsx';

const STATUS = {
  pending:   { label: 'En attente', color: '#f59e0b' },
  shipped:   { label: 'Expédiée',   color: '#5a8dff' },
  delivered: { label: 'Livrée',     color: '#34d399' },
  cancelled: { label: 'Annulée',    color: '#94a3b8' },
};

export function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  async function load() {
    setLoading(true);
    try {
      setOrders(await listOrders());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function setStatus(id, status) {
    try {
      await updateOrderStatus(id, status);
      await load();
    } catch (err) {
      alert(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Supprimer cette commande ?')) return;
    try {
      await deleteOrder(id);
      await load();
    } catch (err) {
      alert(err.message);
    }
  }

  const filtered = useMemo(() => {
    let list = orders;
    if (statusFilter !== 'all') list = list.filter((o) => o.status === statusFilter);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((o) =>
        o.order_number.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        o.customer_phone.includes(q)
      );
    }
    return list;
  }, [orders, statusFilter, search]);

  const statusCounts = useMemo(() => ({
    all:       orders.length,
    pending:   orders.filter((o) => o.status === 'pending').length,
    shipped:   orders.filter((o) => o.status === 'shipped').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
    cancelled: orders.filter((o) => o.status === 'cancelled').length,
  }), [orders]);

  return (
    <div>
      <PageHeader title="Commandes" sub={`${orders.length} commandes au total`} />

      {error && (
        <div style={errBox}>{error}</div>
      )}

      {/* Status tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, borderBottom: '1px solid var(--line)', paddingBottom: 0 }}>
        {[
          { v: 'all',       label: 'Toutes',     color: 'var(--fg)' },
          { v: 'pending',   label: 'En attente', color: '#f59e0b' },
          { v: 'shipped',   label: 'Expédiées',  color: '#5a8dff' },
          { v: 'delivered', label: 'Livrées',    color: '#34d399' },
          { v: 'cancelled', label: 'Annulées',   color: '#94a3b8' },
        ].map((t) => {
          const active = statusFilter === t.v;
          return (
            <button
              key={t.v}
              onClick={() => setStatusFilter(t.v)}
              style={{
                background: 'transparent',
                border: 'none',
                color: active ? t.color : 'var(--fg-mute)',
                padding: '10px 14px',
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                cursor: 'pointer',
                borderBottom: '2px solid ' + (active ? t.color : 'transparent'),
                marginBottom: -1,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              {t.label}
              <span style={{ fontSize: 10, padding: '1px 7px', borderRadius: 10, background: 'var(--bg-soft)', color: 'var(--fg-mute)', fontWeight: 600 }}>
                {statusCounts[t.v]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div style={{ marginBottom: 16, position: 'relative', maxWidth: 420 }}>
        <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--fg-mute)', display: 'flex' }}>
          <Icon name="search" size={14} />
        </div>
        <input
          type="text"
          placeholder="N° commande, nom ou téléphone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            background: 'var(--input-bg)',
            color: 'var(--fg)',
            border: '1px solid var(--line-strong)',
            padding: '10px 12px 10px 36px',
            fontSize: 13,
            outline: 'none',
            borderRadius: 8,
            boxSizing: 'border-box',
          }}
        />
      </div>

      {loading ? (
        <div style={{ padding: 80, textAlign: 'center', color: 'var(--fg-mute)' }}>Chargement...</div>
      ) : filtered.length === 0 ? (
        <div style={{ padding: 60, textAlign: 'center', color: 'var(--fg-mute)', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10 }}>
          <div style={{ marginBottom: 8, opacity: 0.5 }}><Icon name="truck" size={28} stroke={1.2} /></div>
          {orders.length === 0 ? 'Aucune commande pour l\'instant.' : 'Aucune commande ne correspond.'}
        </div>
      ) : (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden' }}>
          {filtered.map((o, i) => {
            const isOpen = expanded === o.id;
            const s = STATUS[o.status] || STATUS.pending;
            return (
              <div
                key={o.id}
                style={{
                  borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                  background: isOpen ? 'var(--bg-soft)' : 'transparent',
                  transition: 'background .15s',
                }}
              >
                <div
                  onClick={() => setExpanded(isOpen ? null : o.id)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '90px 1fr 1fr 1fr auto auto',
                    gap: 16,
                    padding: '14px 16px',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      color: s.color,
                      fontWeight: 600,
                      border: `1px solid ${s.color}`,
                      padding: '3px 8px',
                      borderRadius: 4,
                      textAlign: 'center',
                    }}
                  >
                    {s.label}
                  </span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 600 }}>
                      #{o.order_number}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--fg-mute)', marginTop: 2 }}>
                      {new Date(o.created_at).toLocaleString('fr-FR')}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{o.customer_name}</div>
                    <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{o.customer_phone}</div>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--fg-mute)' }}>
                    {o.customer_wilaya}
                    <div style={{ fontSize: 11, marginTop: 2 }}>{o.items?.length || 0} article(s)</div>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{formatPrice(o.total)}</div>
                  <div style={{ color: 'var(--fg-mute)', fontSize: 14 }}>{isOpen ? '▾' : '▸'}</div>
                </div>

                {isOpen && (
                  <div style={{ padding: '0 16px 16px', borderTop: '1px solid var(--line)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 24, paddingTop: 16 }}>
                      <div>
                        <SubH>Adresse de livraison</SubH>
                        <div style={{ fontSize: 13, lineHeight: 1.7, padding: 14, background: 'var(--surface)', borderRadius: 6, border: '1px solid var(--line)' }}>
                          <div style={{ fontWeight: 600 }}>{o.customer_name}</div>
                          <div>{o.customer_address}</div>
                          <div>{o.customer_zip && o.customer_zip + ' '}{o.customer_wilaya}</div>
                          <div style={{ color: 'var(--accent)', marginTop: 6 }}>{o.customer_phone}</div>
                        </div>
                      </div>
                      <div>
                        <SubH>Articles ({o.items?.length || 0})</SubH>
                        <div style={{ background: 'var(--surface)', borderRadius: 6, border: '1px solid var(--line)', overflow: 'hidden' }}>
                          {(o.items || []).map((it, idx) => (
                            <div
                              key={idx}
                              style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                fontSize: 13,
                                padding: '10px 14px',
                                borderTop: idx === 0 ? 'none' : '1px solid var(--line)',
                              }}
                            >
                              <span>
                                <strong style={{ color: 'var(--fg-mute)', fontWeight: 600 }}>{it.qty}×</strong>{' '}
                                {it.name}{' '}
                                <span style={{ color: 'var(--fg-mute)' }}>· {it.size}</span>
                              </span>
                              <span style={{ fontWeight: 600 }}>{formatPrice(it.price * it.qty)}</span>
                            </div>
                          ))}
                          <div style={{ borderTop: '1px solid var(--line)', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, background: 'var(--bg-soft)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: 'var(--fg-mute)' }}>Sous-total</span>
                              <span>{formatPrice(o.subtotal)}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                              <span style={{ color: 'var(--fg-mute)' }}>Livraison</span>
                              <span>{o.shipping ? formatPrice(o.shipping) : 'Offerte'}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 14, paddingTop: 4, borderTop: '1px solid var(--line)', marginTop: 4 }}>
                              <span>Total</span>
                              <span>{formatPrice(o.total)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 8, marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--line)', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, color: 'var(--fg-mute)', marginRight: 4 }}>Changer statut:</span>
                      {Object.entries(STATUS).map(([k, v]) => (
                        <button
                          key={k}
                          onClick={() => setStatus(o.id, k)}
                          disabled={o.status === k}
                          style={{
                            background: o.status === k ? v.color : 'transparent',
                            color: o.status === k ? '#000' : v.color,
                            border: `1px solid ${v.color}`,
                            padding: '6px 12px',
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: o.status === k ? 'default' : 'pointer',
                            borderRadius: 4,
                          }}
                        >
                          {v.label}
                        </button>
                      ))}
                      <button
                        onClick={() => handleDelete(o.id)}
                        style={{ marginLeft: 'auto', background: 'transparent', border: '1px solid salmon', color: 'salmon', padding: '6px 12px', fontSize: 12, cursor: 'pointer', borderRadius: 4 }}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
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

function SubH({ children }) {
  return (
    <div style={{ fontSize: 11, color: 'var(--fg-mute)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
      {children}
    </div>
  );
}

const errBox = {
  padding: '12px 14px',
  background: 'rgba(255,80,80,0.08)',
  border: '1px solid rgba(255,80,80,0.3)',
  color: 'salmon',
  fontSize: 13,
  borderRadius: 6,
  marginBottom: 16,
};
