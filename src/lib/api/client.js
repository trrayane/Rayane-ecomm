// Thin fetch wrapper that attaches the JWT and parses JSON.
//
// Dev: defaults to http://localhost:4000/api (separate backend on :4000)
// Prod: defaults to /api (same origin as the frontend bundle, served by Express)
// Override with VITE_API_BASE env var if you split frontend and backend hosts.

export const API_BASE =
  import.meta.env.VITE_API_BASE ||
  (import.meta.env.DEV ? 'http://localhost:4000/api' : '/api');

// Server origin for static assets (uploads). In prod the API base is just "/api"
// so we strip it to get an empty string (=> same origin). In dev it's a full URL.
export const SERVER_ORIGIN = API_BASE.replace(/\/api\/?$/, '');

export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:|data:)/.test(path)) return path;
  return SERVER_ORIGIN + (path.startsWith('/') ? path : '/' + path);
}

const TOKEN_KEY = 'rayane_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

export async function api(path, { method = 'GET', body, headers = {} } = {}) {
  const token = tokenStore.get();
  const res = await fetch(API_BASE + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try {
    data = await res.json();
  } catch {
    // empty body
  }
  if (!res.ok) {
    const msg = data?.error || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

// Multipart upload — no Content-Type header (browser sets the boundary for us).
export async function uploadFile(file) {
  const token = tokenStore.get();
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(API_BASE + '/upload', {
    method: 'POST',
    headers: token ? { Authorization: 'Bearer ' + token } : {},
    body: form,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error || `Upload failed (${res.status})`);
  return data.url;
}
