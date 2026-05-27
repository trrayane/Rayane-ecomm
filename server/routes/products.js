import { Router } from 'express';
import { db } from '../db.js';
import { requireAdmin } from '../auth.js';

export const productRoutes = Router();

// Public: list all products
productRoutes.get('/', (_req, res) => {
  const products = db.table('products');
  res.json({ products });
});

// Public: get one by slug
productRoutes.get('/:slug', (req, res) => {
  const products = db.table('products');
  const p = products.find((x) => x.slug === req.params.slug);
  if (!p) return res.status(404).json({ error: 'Produit introuvable' });
  res.json({ product: p });
});

// Admin: create
productRoutes.post('/', requireAdmin, (req, res) => {
  const products = db.table('products');
  const payload = req.body || {};
  if (!payload.slug || !payload.name || !payload.price) {
    return res.status(400).json({ error: 'Champs requis: slug, name, price' });
  }
  if (products.some((p) => p.slug === payload.slug)) {
    return res.status(409).json({ error: 'Ce slug existe déjà' });
  }
  const product = {
    id: db.uuid(),
    ...payload,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  products.unshift(product);
  db.saveTable('products', products);
  res.json({ product });
});

// Admin: update by id
productRoutes.put('/:id', requireAdmin, (req, res) => {
  const products = db.table('products');
  const idx = products.findIndex((p) => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Produit introuvable' });
  products[idx] = {
    ...products[idx],
    ...req.body,
    id: products[idx].id,
    updatedAt: new Date().toISOString(),
  };
  db.saveTable('products', products);
  res.json({ product: products[idx] });
});

// Admin: delete by id
productRoutes.delete('/:id', requireAdmin, (req, res) => {
  const products = db.table('products');
  const next = products.filter((p) => p.id !== req.params.id);
  if (next.length === products.length) return res.status(404).json({ error: 'Produit introuvable' });
  db.saveTable('products', next);
  res.json({ ok: true });
});
