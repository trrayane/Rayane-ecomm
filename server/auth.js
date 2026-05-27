import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SECRET_FILE = path.join(__dirname, '.jwt-secret');

function loadOrCreateSecret() {
  // 1. Prefer env var (production)
  if (process.env.JWT_SECRET) return process.env.JWT_SECRET;

  // 2. Fall back to a per-install stable secret stored on disk
  if (fs.existsSync(SECRET_FILE)) {
    return fs.readFileSync(SECRET_FILE, 'utf8').trim();
  }
  const generated = crypto.randomBytes(48).toString('base64url');
  fs.writeFileSync(SECRET_FILE, generated, { mode: 0o600 });
  console.warn(
    '⚠️  No JWT_SECRET env var set — a random one was generated and saved to server/.jwt-secret.\n' +
      '   Set JWT_SECRET in your environment for production deployments.'
  );
  return generated;
}

const SECRET = loadOrCreateSecret();
const TOKEN_TTL = '7d';

export function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: TOKEN_TTL });
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch {
    return null;
  }
}

export function authOptional(req, _res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  req.user = token ? verifyToken(token) : null;
  next();
}

export function requireAuth(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  next();
}

export function requireAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  next();
}

// Honeypot: a body field that real users never see/fill. Bots filling random
// inputs trip it and get a 400. Pair with rate-limiting for real coverage.
export function rejectHoneypot(field = 'website') {
  return (req, res, next) => {
    if (req.body && req.body[field]) {
      // Looks like a bot — fake a slow response to slow them down, then reject
      setTimeout(() => res.status(400).json({ error: 'Requête invalide' }), 1500);
      return;
    }
    next();
  };
}
