// Simple JSON-file database. One file, easy to inspect, no native deps.
// Layout: { users: [], products: [], categories: [], orders: [] }

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// DATA_DIR env var lets us point at a mounted volume in production
// (e.g. Railway/Fly.io). Defaults to the server folder in development.
const DATA_DIR = process.env.DATA_DIR || __dirname;
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_FILE = path.join(DATA_DIR, 'data.json');

const EMPTY = { users: [], products: [], categories: [], orders: [] };

function read() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(EMPTY, null, 2));
    return structuredClone(EMPTY);
  }
  const raw = fs.readFileSync(DB_FILE, 'utf8');
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(EMPTY);
  }
}

function write(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

export const db = {
  read,
  write,
  // Helpers
  table(name) {
    const data = read();
    if (!Array.isArray(data[name])) data[name] = [];
    return data[name];
  },
  saveTable(name, rows) {
    const data = read();
    data[name] = rows;
    write(data);
  },
  uuid() {
    // small random id — fine for a demo, not collision-proof at scale
    return (
      Date.now().toString(36) +
      '-' +
      Math.random().toString(36).slice(2, 10)
    );
  },
};
