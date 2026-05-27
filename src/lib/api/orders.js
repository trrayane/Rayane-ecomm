import { api } from './client.js';

export async function createOrder({ customer, cart, subtotal, shipping }) {
  const items = cart.map((it) => ({
    product_id: it.product.id,
    slug: it.product.slug,
    name: it.product.name,
    price: it.product.price,
    size: it.size,
    qty: it.qty,
  }));
  const { order } = await api('/orders', {
    method: 'POST',
    body: { customer, items, subtotal, shipping, website: '' /* honeypot */ },
  });
  return order;
}

export async function listOrders() {
  const { orders } = await api('/orders');
  return orders;
}

export async function updateOrderStatus(id, status) {
  const { order } = await api('/orders/' + id, { method: 'PUT', body: { status } });
  return order;
}

export async function deleteOrder(id) {
  await api('/orders/' + id, { method: 'DELETE' });
}
