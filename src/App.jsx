import { useState, useEffect, useMemo } from 'react';
import { applyTheme } from './theme.js';

import { CatalogProvider } from './lib/CatalogContext.jsx';
import { useAuth } from './lib/useAuth.js';

import { TopBanner } from './layout/TopBanner.jsx';
import { Header } from './layout/Header.jsx';
import { Footer } from './layout/Footer.jsx';
import { CartDrawer } from './layout/CartDrawer.jsx';

import { Home } from './pages/Home.jsx';
import { Category } from './pages/Category.jsx';
import { Product } from './pages/Product.jsx';
import { Cart } from './pages/Cart.jsx';
import { About } from './pages/About.jsx';
import { Admin } from './pages/Admin.jsx';
import { AdminLogin } from './pages/AdminLogin.jsx';

import { QuickView } from './components/QuickView.jsx';
import { StyleFinder } from './components/StyleFinder.jsx';
import { Toast } from './components/Toast.jsx';

function AppShell() {
  const auth = useAuth();
  const [mode, setMode] = useState('dark');
  const [nav, setNav] = useState({ page: 'home', slug: null, filter: null });
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [styleFinder, setStyleFinder] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    applyTheme({ mode, accent: 'blue' });
  }, [mode]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [nav]);

  useEffect(() => {
    if (nav.page === 'admin-login' && auth.user && auth.isAdmin) {
      setNav((n) => ({ ...n, page: 'admin' }));
    }
  }, [nav.page, auth.user, auth.isAdmin]);

  const navObj = useMemo(
    () => ({
      ...nav,
      go: (next) =>
        setNav((prev) => ({
          ...prev,
          ...next,
          slug: next.slug ?? null,
          filter: next.filter ?? null,
        })),
    }),
    [nav]
  );

  const addToCart = (product, opts = { size: product.sizes[0], qty: 1 }) => {
    setCart((prev) => {
      const existing = prev.findIndex((it) => it.product.id === product.id && it.size === opts.size);
      if (existing >= 0) {
        const copy = [...prev];
        copy[existing] = { ...copy[existing], qty: copy[existing].qty + (opts.qty || 1) };
        return copy;
      }
      return [...prev, { product, size: opts.size, qty: opts.qty || 1 }];
    });
    setToast(`${product.name} ajouté au panier`);
    setTimeout(() => setToast(''), 2200);
  };

  const removeFromCart = (i) => setCart((prev) => prev.filter((_, idx) => idx !== i));
  const setQty = (i, q) => setCart((prev) => prev.map((it, idx) => (idx === i ? { ...it, qty: q } : it)));
  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((s, it) => s + it.qty, 0);
  const toggleMode = () => setMode((m) => (m === 'dark' ? 'light' : 'dark'));

  const isAdminRoute = nav.page === 'admin' || nav.page === 'admin-login';
  const adminGate = nav.page === 'admin' && (!auth.user || !auth.isAdmin);

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--fg)', minHeight: '100vh' }}>
      {!isAdminRoute && <TopBanner />}
      {!isAdminRoute && (
        <Header
          nav={navObj}
          cartCount={cartCount}
          onCartOpen={() => setDrawerOpen(true)}
          onStyleFinder={() => setStyleFinder(true)}
          mode={mode}
          onToggleMode={toggleMode}
        />
      )}

      {nav.page === 'home'     && <Home nav={navObj} onQuickView={setQuickView} onAdd={addToCart} onStyleFinder={() => setStyleFinder(true)} />}
      {nav.page === 'category' && <Category nav={navObj} onQuickView={setQuickView} onAdd={addToCart} />}
      {nav.page === 'product'  && <Product nav={navObj} onAdd={addToCart} onQuickView={setQuickView} />}
      {nav.page === 'cart'     && <Cart nav={navObj} cart={cart} onRemove={removeFromCart} onQty={setQty} onClearCart={clearCart} />}
      {nav.page === 'about'    && <About nav={navObj} />}
      {nav.page === 'admin-login' && <AdminLogin nav={navObj} auth={auth} />}
      {nav.page === 'admin' && !auth.loading && (adminGate ? <AdminLogin nav={navObj} auth={auth} /> : <Admin nav={navObj} auth={auth} />)}

      {!isAdminRoute && <Footer nav={navObj} />}

      <CartDrawer open={drawerOpen} items={cart} onClose={() => setDrawerOpen(false)} onRemove={removeFromCart} onQty={setQty} nav={navObj} />
      {quickView && (
        <QuickView
          product={quickView}
          onClose={() => setQuickView(null)}
          onOpen={(p) => navObj.go({ page: 'product', slug: p.slug })}
          onAdd={addToCart}
        />
      )}
      <StyleFinder open={styleFinder} onClose={() => setStyleFinder(false)} onAdd={addToCart} />
      <Toast message={toast} />
    </div>
  );
}

export default function App() {
  return (
    <CatalogProvider>
      <AppShell />
    </CatalogProvider>
  );
}
