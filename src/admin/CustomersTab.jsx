import { useEffect, useState, useMemo } from 'react';
import { listOrders } from '../lib/api/orders.js';
import { formatPrice } from '../data.js';
import { Icon } from '../components/Icon.jsx';

export function CustomersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    listOrders().then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false));
  }, []);

  // Group orders by phone — phone is the unique-ish identifier for our customers
  const customers = useMemo(() => {
    const map = new Map();
    orders.forEach((o) => {
      const key = o.customer_phone;
      if (!key) return;
      const entry = map.get(key) || {
        phone: key,
        name: o.customer_name,
        wilaya: o.customer_wilaya,
        address: o.customer_address,
        orders: [],
        totalSpent: 0,
        lastOrder: null,
      };
      entry.orders.push(o);
      if (o.status !== 'cancelled') entry.totalSpent += o.total;
      if (!entry.lastOrder || new Date(o.created_at) > new Date(entry.lastOrder)) {
        entry.lastOrder = o.created_at;
        // Use the most recent name/address (in case it changed)
        entry.name = o.customer_name;
        entry.address = o.customer_address;
        entry.wilaya = o.customer_wilaya;
      }
      map.set(key, entry);
    });
    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [orders]);

  const filtered = useMemo(() => {
    if (!search) return customers;
    const q = search.toLowerCase();
    return customers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.phone.includes(q) || c.wilaya?.toLowerCase().includes(q)
    );
  }, [customers, search]);

  const totalRevenue = customers.reduce((s, c) => s + c.totalSpent, 0);
  const repeatCustomers = customers.filter((c) => c.orders.length > 1).length;

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
          Clients
        </h1>
        <div style={{ fontSize: 14, color: 'var(--fg-mute)', marginTop: 4 }}>
          {customers.length} client{customers.length > 1 ? 's' : ''}
          {repeatCustomers > 0 && (
            <> · {repeatCustomers} récurrent{repeatCustomers > 1 ? 's' : ''}</>
          )}
        </div>
      </div>

      {/* Search */}
      <div style={{ marginBottom: 16, position: 'relative', maxWidth: 420 }}>
        <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--fg-mute)', display: 'flex' }}>
          <Icon name="search" size={14} />
        </div>
        <input
          type="text"
          placeholder="Nom, téléphone ou wilaya..."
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
        <div style={{ padding: 60, textAlign: 'center', color: 'var(--fg-mute)' }}>Chargement...</div>
      ) : filtered.length === 0 ? (
        <div style={{ padding: 60, textAlign: 'center', color: 'var(--fg-mute)', background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10 }}>
          <div style={{ marginBottom: 8, opacity: 0.5 }}><Icon name="user" size={28} stroke={1.2} /></div>
          {customers.length === 0
            ? 'Aucun client pour l\'instant. Les clients apparaîtront après les premières commandes.'
            : 'Aucun client ne correspond.'}
        </div>
      ) : (
        <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 10, overflow: 'hidden' }}>
          {/* Header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '40px 2fr 1.5fr 1fr 100px 1fr 30px',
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
            <div>Client</div>
            <div>Contact</div>
            <div style={{ textAlign: 'center' }}>Commandes</div>
            <div>Dernière</div>
            <div style={{ textAlign: 'right' }}>Total dépensé</div>
            <div></div>
          </div>

          {filtered.map((c, i) => {
            const isOpen = expanded === c.phone;
            const isVIP = c.totalSpent >= totalRevenue * 0.15 && customers.length > 5; // top 15% spend
            return (
              <div
                key={c.phone}
                style={{
                  borderTop: i === 0 ? 'none' : '1px solid var(--line)',
                  background: isOpen ? 'var(--bg-soft)' : 'transparent',
                  transition: 'background .15s',
                }}
              >
                <div
                  onClick={() => setExpanded(isOpen ? null : c.phone)}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '40px 2fr 1.5fr 1fr 100px 1fr 30px',
                    gap: 16,
                    padding: '14px 16px',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  {/* Avatar with initials */}
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '50%',
                      background: 'var(--bg-soft)',
                      border: '1px solid var(--line)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 700,
                      color: 'var(--accent)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {c.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
                      {c.name}
                      {isVIP && (
                        <span style={{ fontSize: 10, padding: '1px 6px', background: 'rgba(245,158,11,0.15)', color: '#f59e0b', borderRadius: 3, fontWeight: 700 }}>
                          VIP
                        </span>
                      )}
                      {c.orders.length > 1 && !isVIP && (
                        <span style={{ fontSize: 10, padding: '1px 6px', background: 'rgba(52,211,153,0.15)', color: '#34d399', borderRadius: 3, fontWeight: 700 }}>
                          Récurrent
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{c.wilaya || '—'}</div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg-mute)' }}>{c.phone}</div>
                  <div style={{ textAlign: 'center', fontSize: 14, fontWeight: 600 }}>{c.orders.length}</div>
                  <div style={{ fontSize: 12, color: 'var(--fg-mute)' }}>
                    {new Date(c.lastOrder).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                  </div>
                  <div style={{ textAlign: 'right', fontWeight: 700, fontSize: 14 }}>{formatPrice(c.totalSpent)}</div>
                  <div style={{ color: 'var(--fg-mute)', fontSize: 14 }}>{isOpen ? '▾' : '▸'}</div>
                </div>

                {isOpen && (
                  <div style={{ padding: '0 16px 16px 64px', borderTop: '1px solid var(--line)' }}>
                    <div style={{ paddingTop: 12, fontSize: 11, color: 'var(--fg-mute)', fontWeight: 600, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Historique des commandes
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {c.orders.map((o) => (
                        <div
                          key={o.id}
                          style={{
                            display: 'grid',
                            gridTemplateColumns: '90px 1fr 1fr auto',
                            gap: 12,
                            padding: '8px 12px',
                            background: 'var(--surface)',
                            border: '1px solid var(--line)',
                            borderRadius: 6,
                            fontSize: 13,
                            alignItems: 'center',
                          }}
                        >
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg-mute)' }}>#{o.order_number}</span>
                          <span style={{ fontSize: 12, color: 'var(--fg-mute)' }}>
                            {new Date(o.created_at).toLocaleDateString('fr-FR')} · {o.items?.length || 0} article(s)
                          </span>
                          <span style={{ fontSize: 11, color: 'var(--fg-mute)' }}>{o.status}</span>
                          <span style={{ fontWeight: 700 }}>{formatPrice(o.total)}</span>
                        </div>
                      ))}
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
