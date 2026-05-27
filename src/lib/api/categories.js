import { api } from './client.js';

export async function listCategories() {
  const { categories } = await api('/categories');
  return categories;
}

export async function createCategory(payload) {
  const { category } = await api('/categories', { method: 'POST', body: payload });
  return category;
}

export async function updateCategory(slug, patch) {
  const { category } = await api('/categories/' + slug, { method: 'PUT', body: patch });
  return category;
}

export async function deleteCategory(slug) {
  await api('/categories/' + slug, { method: 'DELETE' });
}
