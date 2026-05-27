import { api } from './client.js';

export async function listProducts() {
  const { products } = await api('/products');
  return products;
}

export async function createProduct(p) {
  const { product } = await api('/products', { method: 'POST', body: p });
  return product;
}

export async function updateProduct(id, p) {
  const { product } = await api('/products/' + id, { method: 'PUT', body: p });
  return product;
}

export async function deleteProduct(id) {
  await api('/products/' + id, { method: 'DELETE' });
}
