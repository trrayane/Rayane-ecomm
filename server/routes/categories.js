import { Router } from 'express';
import { db } from '../db.js';
import { requireAdmin } from '../auth.js';

export const categoryRoutes = Router();

categoryRoutes.get('/', (_req, res) => {
  const categories = db.table('categories');
  res.json({ categories });
});

categoryRoutes.post('/', requireAdmin, (req, res) => {
  const { slug, name, short } = req.body || {};
  if (!slug || !name) return res.status(400).json({ error: 'slug et name requis' });
  const categories = db.table('categories');
  if (categories.some((c) => c.slug === slug)) {
    return res.status(409).json({ error: 'Ce slug existe déjà' });
  }
  const cat = { slug, name, short: short || name };
  categories.push(cat);
  db.saveTable('categories', categories);
  res.json({ category: cat });
});

categoryRoutes.put('/:slug', requireAdmin, (req, res) => {
  const categories = db.table('categories');
  const idx = categories.findIndex((c) => c.slug === req.params.slug);
  if (idx === -1) return res.status(404).json({ error: 'Catégorie introuvable' });
  const { name, short } = req.body || {};
  categories[idx] = { ...categories[idx], name: name ?? categories[idx].name, short: short ?? categories[idx].short };
  db.saveTable('categories', categories);
  res.json({ category: categories[idx] });
});

categoryRoutes.delete('/:slug', requireAdmin, (req, res) => {
  const categories = db.table('categories');
  const next = categories.filter((c) => c.slug !== req.params.slug);
  if (next.length === categories.length) return res.status(404).json({ error: 'Catégorie introuvable' });
  db.saveTable('categories', next);
  res.json({ ok: true });
});
