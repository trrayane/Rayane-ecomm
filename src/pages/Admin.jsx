import { useState, useEffect } from 'react';
import { AdminSidebar } from '../admin/AdminSidebar.jsx';
import { ProductsTab } from '../admin/ProductsTab.jsx';
import { OrdersTab } from '../admin/OrdersTab.jsx';
import { StatsTab } from '../admin/StatsTab.jsx';
import { CategoriesTab } from '../admin/CategoriesTab.jsx';
import { CustomersTab } from '../admin/CustomersTab.jsx';
import { useCatalog } from '../lib/CatalogContext.jsx';
import { listOrders } from '../lib/api/orders.js';

const NAV_ITEMS = [
  { key: 'stats',      label: 'Vue d\'ensemble', icon: 'grid' },
  { key: 'orders',     label: 'Commandes',       icon: 'truck' },
  { key: 'products',   label: 'Produits',        icon: 'package' },
  { key: 'categories', label: 'Catégories',      icon: 'list' },
  { key: 'customers',  label: 'Clients',         icon: 'user' },
];

export function Admin({ nav, auth }) {
  const { products, categories } = useCatalog();
  const [tab, setTab] = useState('stats');
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    listOrders()
      .then((o) => setPendingCount(o.filter((x) => x.status === 'pending').length))
      .catch(() => {});
  }, [tab]);

  const totals = {
    products: products.length,
    categories: categories.filter((c) => c.slug !== 'all').length,
    orders: pendingCount,
  };

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '240px 1fr',
        gridTemplateAreas: '"sidebar main"',
        minHeight: '100vh',
        background: 'var(--bg-soft)',
      }}
      className="page-enter"
    >
      <AdminSidebar tab={tab} setTab={setTab} auth={auth} nav={nav} items={NAV_ITEMS} totals={totals} />

      <main style={{ gridArea: 'main', padding: '32px 40px', minWidth: 0 }}>
        {tab === 'stats'      && <StatsTab onJump={setTab} user={auth.user} />}
        {tab === 'orders'     && <OrdersTab />}
        {tab === 'products'   && <ProductsTab />}
        {tab === 'categories' && <CategoriesTab />}
        {tab === 'customers'  && <CustomersTab />}
      </main>
    </div>
  );
}
