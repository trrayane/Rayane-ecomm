import { Router } from 'express';
import bcrypt from 'bcrypt';
import { db } from '../db.js';
import { signToken, requireAuth, rejectHoneypot } from '../auth.js';

export const authRoutes = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

authRoutes.post('/signup', rejectHoneypot('website'), async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email et mot de passe requis' });
  if (!EMAIL_RE.test(email)) return res.status(400).json({ error: 'Email invalide' });
  if (password.length < 8) return res.status(400).json({ error: 'Mot de passe : 8 caractères minimum' });
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
    return res.status(400).json({ error: 'Mot de passe : majuscule, minuscule et chiffre requis' });
  }

  const users = db.table('users');
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ error: 'Cet email existe déjà' });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  // First user becomes admin automatically — convenient bootstrap for the demo.
  const role = users.length === 0 ? 'admin' : 'customer';
  const user = {
    id: db.uuid(),
    email: email.toLowerCase(),
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  db.saveTable('users', users);

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

authRoutes.post('/signin', rejectHoneypot('website'), async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email et mot de passe requis' });

  const users = db.table('users');
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return res.status(401).json({ error: 'Identifiants invalides' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Identifiants invalides' });

  const token = signToken({ id: user.id, email: user.email, role: user.role });
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
});

authRoutes.get('/me', requireAuth, (req, res) => {
  const users = db.table('users');
  const user = users.find((u) => u.id === req.user.id);
  if (!user) return res.status(401).json({ error: 'Compte introuvable' });
  res.json({ user: { id: user.id, email: user.email, role: user.role } });
});
