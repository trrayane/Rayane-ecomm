import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { listProducts } from './api/products.js';
import { listCategories } from './api/categories.js';
import { PRODUCTS as SEED_PRODUCTS, CATEGORIES as SEED_CATEGORIES } from '../data.js';

const CatalogContext = createContext(null);

export function CatalogProvider({ children }) {
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [categories, setCategories] = useState(SEED_CATEGORIES);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('seed');

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [p, c] = await Promise.all([listProducts(), listCategories()]);
      if (p && p.length) {
        setProducts(p);
        setSource('api');
      }
      if (c && c.length) {
        setCategories([{ slug: 'all', name: 'Toute la boutique', short: 'Boutique' }, ...c]);
      }
    } catch (err) {
      console.warn('Catalog load failed, using seed data:', err.message);
      setSource('seed');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <CatalogContext.Provider value={{ products, categories, loading, source, refresh }}>
      {children}
    </CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error('useCatalog must be used within CatalogProvider');
  return ctx;
}
