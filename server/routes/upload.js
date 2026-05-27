import { Router } from 'express';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { requireAdmin } from '../auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In production we put uploads inside DATA_DIR so they share the persistent volume
// with data.json. In dev they live alongside the source.
const DEFAULT_UPLOAD_DIR = process.env.DATA_DIR
  ? path.join(process.env.DATA_DIR, 'uploads')
  : path.join(__dirname, '..', 'uploads');

export const UPLOAD_DIR = process.env.UPLOAD_DIR || DEFAULT_UPLOAD_DIR;

if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const safe = path.basename(file.originalname, ext).replace(/[^a-z0-9-_]/gi, '-').slice(0, 40);
    cb(null, `${Date.now()}-${safe}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
  fileFilter: (_req, file, cb) => {
    const ok = /^image\/(jpe?g|png|webp|gif|avif)$/.test(file.mimetype);
    cb(ok ? null : new Error('Format image non supporté'), ok);
  },
});

export const uploadRoutes = Router();

uploadRoutes.post('/', requireAdmin, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Aucun fichier reçu' });
  res.json({ url: '/uploads/' + req.file.filename, filename: req.file.filename });
});

uploadRoutes.delete('/:filename', requireAdmin, (req, res) => {
  const filename = path.basename(req.params.filename);
  const target = path.join(UPLOAD_DIR, filename);
  if (!fs.existsSync(target)) return res.status(404).json({ error: 'Fichier introuvable' });
  fs.unlinkSync(target);
  res.json({ ok: true });
});
