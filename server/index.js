// Express backend for Rayane ecomm.
// Dev: serves API on :4000, frontend is on :5173 (Vite).
// Prod: serves both the API and the built React app from the same origin.

import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import rateLimit from 'express-rate-limit';
import { authOptional } from './auth.js';
import { authRoutes } from './routes/auth.js';
import { productRoutes } from './routes/products.js';
import { categoryRoutes } from './routes/categories.js';
import { orderRoutes } from './routes/orders.js';
import { uploadRoutes, UPLOAD_DIR } from './routes/upload.js';
import { seedIfEmpty } from './seed.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IS_PROD = process.env.NODE_ENV === 'production';
const PORT = process.env.PORT || 4000;

// Behind Railway/Fly/etc. the X-Forwarded-For header gives the real client IP.
// Required so express-rate-limit doesn't see every request as coming from the LB.
const app = express();
app.set('trust proxy', 1);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 10,
  standardHeaders: true, legacyHeaders: false,
  message: { error: 'Trop de tentatives. Réessayez dans 15 minutes.' },
});
const ordersLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, max: 20,
  standardHeaders: true, legacyHeaders: false,
  message: { error: 'Trop de commandes consécutives. Réessayez plus tard.' },
});
const uploadLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, max: 30,
  standardHeaders: true, legacyHeaders: false,
  message: { error: "Trop d'uploads. Patientez quelques minutes." },
});
const apiLimiter = rateLimit({
  windowMs: 60 * 1000, max: 200,
  standardHeaders: true, legacyHeaders: false,
  message: { error: 'Trop de requêtes. Patientez un instant.' },
});

// CORS — only relevant in dev (Vite on :5173 calling API on :4000).
// In prod same-origin so CORS is a no-op but keeping the middleware is harmless.
app.use(cors({
  origin: IS_PROD ? (process.env.ALLOWED_ORIGIN || true) : true,
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));
app.use(authOptional);

app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString().slice(11, 19)}] ${req.method} ${req.path}`);
  next();
});

app.get('/api/health', (_req, res) => res.json({ ok: true, time: new Date().toISOString() }));

app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));

app.use('/api', apiLimiter);
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', ordersLimiter, orderRoutes);
app.use('/api/upload', uploadLimiter, uploadRoutes);

app.use('/api', (_req, res) => res.status(404).json({ error: 'Route inconnue' }));

// In production, serve the built React app + SPA fallback for client routes
if (IS_PROD) {
  const distDir = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir, { maxAge: '1d', index: false }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next();
      res.sendFile(path.join(distDir, 'index.html'));
    });
    console.log('[server] Serving built frontend from', distDir);
  } else {
    console.warn('[server] dist/ not found — run `npm run build` before starting in production');
  }
}

app.use((err, _req, res, _next) => {
  console.error('[error]', err);
  res.status(500).json({ error: err.message || 'Erreur serveur' });
});

seedIfEmpty();

app.listen(PORT, () => {
  console.log(`\n🚀 Server ready on port ${PORT} (${IS_PROD ? 'production' : 'development'})`);
  if (!IS_PROD) {
    console.log(`   First user to sign up becomes admin automatically.\n`);
  }
});
