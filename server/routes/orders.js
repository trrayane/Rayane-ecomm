import { Router } from 'express';
import { db } from '../db.js';
import { requireAdmin, rejectHoneypot } from '../auth.js';

export const orderRoutes = Router();

function genOrderNumber() {
  return 'RY-' + Math.floor(Math.random() * 9000 + 1000) + '-' + Date.now().toString(36).toUpperCase().slice(-4);
}

// Phone validation: 8-15 digits, optionally prefixed with + (Algerian / international)
const PHONE_RE = /^\+?\d[\d\s-]{7,18}$/;

// Public: anyone can place an order. Honeypot + validation + rate limit (in index.js).
orderRoutes.post('/', rejectHoneypot('website'), (req, res) => {
  const { customer, items, subtotal, shipping } = req.body || {};
  if (!customer?.name || !customer?.phone || !items?.length) {
    return res.status(400).json({ error: 'Données manquantes (nom, téléphone, articles)' });
  }
  if (customer.name.length < 2 || customer.name.length > 80) {
    return res.status(400).json({ error: 'Nom invalide' });
  }
  if (!PHONE_RE.test(customer.phone.replace(/\s/g, ''))) {
    return res.status(400).json({ error: 'Téléphone invalide' });
  }
  if (!Array.isArray(items) || items.length > 30) {
    return res.status(400).json({ error: 'Trop d\'articles' });
  }
  // Verify the prices the client sent against our DB (anti price-tampering)
  const products = db.table('products');
  let computedSubtotal = 0;
  for (const it of items) {
    const dbProduct = products.find((p) => p.id === it.product_id || p.slug === it.slug);
    if (!dbProduct) return res.status(400).json({ error: `Produit introuvable: ${it.name}` });
    if (it.qty < 1 || it.qty > 99) return res.status(400).json({ error: 'Quantité invalide' });
    computedSubtotal += dbProduct.price * it.qty;
    it.price = dbProduct.price; // overwrite with trusted price
    it.name = dbProduct.name;
  }
  // Recompute shipping server-side: free over 15k DA, else 800 DA
  const trustedSubtotal = computedSubtotal;
  const trustedShipping = trustedSubtotal >= 15000 ? 0 : 800;
  const total = trustedSubtotal + trustedShipping;

  const order = {
    id: db.uuid(),
    order_number: genOrderNumber(),
    customer_name:    customer.name.trim(),
    customer_phone:   customer.phone.trim(),
    customer_address: (customer.address || '').trim(),
    customer_wilaya:  (customer.wilaya || '').trim(),
    customer_zip:     (customer.zip || '').trim(),
    items,
    subtotal: trustedSubtotal,
    shipping: trustedShipping,
    total,
    status: 'pending',
    created_at: new Date().toISOString(),
  };
  const orders = db.table('orders');
  orders.unshift(order);
  db.saveTable('orders', orders);
  res.json({ order });
});

// Admin: list all
orderRoutes.get('/', requireAdmin, (_req, res) => {
  const orders = db.table('orders');
  res.json({ orders });
});

// Admin: update status
orderRoutes.put('/:id', requireAdmin, (req, res) => {
  const orders = db.table('orders');
  const idx = orders.findIndex((o) => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Commande introuvable' });
  const { status } = req.body || {};
  if (!['pending', 'shipped', 'delivered', 'cancelled'].includes(status)) {
    return res.status(400).json({ error: 'Statut invalide' });
  }
  orders[idx] = { ...orders[idx], status };
  db.saveTable('orders', orders);
  res.json({ order: orders[idx] });
});

// Admin: delete
orderRoutes.delete('/:id', requireAdmin, (req, res) => {
  const orders = db.table('orders');
  const next = orders.filter((o) => o.id !== req.params.id);
  if (next.length === orders.length) return res.status(404).json({ error: 'Commande introuvable' });
  db.saveTable('orders', next);
  res.json({ ok: true });
});
