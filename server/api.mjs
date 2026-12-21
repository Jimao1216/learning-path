// Learner-data API. Stores everything in one JSON file with atomic writes and rolling backups.
// Learner data is keyed by stable content IDs (lessonId / questionId), never by array position,
// so editing course content does not invalidate saved progress, notes or attempts.
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const SCHEMA_VERSION = 1;
const ALLOWED_ROOTS = new Set(['lastVisit', 'lessons', 'notes', 'attempts', 'practice', 'exams', 'preferences']);
const BACKUP_INTERVAL_MS = 60 * 60 * 1000;
const MAX_BACKUPS = 40;
// Note images: stored as content-addressed files in <dataDir>/images, never modified or deleted.
const IMAGE_TYPES = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
const IMAGE_NAME = /^[a-f0-9]{24}\.(png|jpg|webp|gif)$/;
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export function emptyData() {
  const now = new Date().toISOString();
  return {
    schemaVersion: SCHEMA_VERSION,
    createdAt: now,
    updatedAt: now,
    lastVisit: null,
    lessons: {},
    notes: {},
    attempts: [],
    practice: {},
    exams: {},
    preferences: {},
  };
}

function migrate(data) {
  const base = emptyData();
  const merged = { ...base, ...data };
  for (const key of ALLOWED_ROOTS) if (merged[key] === undefined) merged[key] = base[key];
  merged.schemaVersion = SCHEMA_VERSION;
  return merged;
}

export function createStore(dataDir = process.env.MAA_DATA_DIR || path.join(ROOT, 'data')) {
  const file = path.join(dataDir, 'learner-data.json');
  const backupDir = path.join(dataDir, 'backups');
  const imageDir = path.join(dataDir, 'images');
  fs.mkdirSync(backupDir, { recursive: true });
  fs.mkdirSync(imageDir, { recursive: true });

  let data;
  if (fs.existsSync(file)) {
    try {
      data = migrate(JSON.parse(fs.readFileSync(file, 'utf8')));
    } catch (err) {
      // Never silently discard a corrupt file: keep a copy and start from the newest backup.
      const corrupt = `${file}.corrupt-${Date.now()}`;
      fs.copyFileSync(file, corrupt);
      console.error(`[api] learner-data.json unreadable, saved copy to ${corrupt}`, err);
      data = migrate(loadNewestBackup(backupDir) ?? emptyData());
    }
  } else {
    data = emptyData();
  }

  function backup(reason = 'auto') {
    if (!fs.existsSync(file)) return null;
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const target = path.join(backupDir, `learner-data-${stamp}-${reason}.json`);
    fs.copyFileSync(file, target);
    const files = fs.readdirSync(backupDir).filter((f) => f.endsWith('.json')).sort();
    for (const old of files.slice(0, Math.max(0, files.length - MAX_BACKUPS))) fs.unlinkSync(path.join(backupDir, old));
    return target;
  }

  function maybeAutoBackup() {
    const files = fs.readdirSync(backupDir).filter((f) => f.endsWith('.json')).sort();
    const last = files.at(-1);
    const lastTime = last ? fs.statSync(path.join(backupDir, last)).mtimeMs : 0;
    if (Date.now() - lastTime > BACKUP_INTERVAL_MS) backup('auto');
  }

  function persist() {
    maybeAutoBackup();
    data.updatedAt = new Date().toISOString();
    const tmp = `${file}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
    fs.renameSync(tmp, file);
  }

  function applyOps(ops) {
    if (!Array.isArray(ops) || ops.length === 0) throw new Error('ops must be a non-empty array');
    for (const op of ops) {
      if (!Array.isArray(op.path) || op.path.length === 0 || !ALLOWED_ROOTS.has(op.path[0])) {
        throw new Error(`invalid path: ${JSON.stringify(op.path)}`);
      }
      if (op.path.some((p) => typeof p !== 'string' || p === '__proto__' || p === 'constructor' || p === 'prototype')) {
        throw new Error('invalid path segment');
      }
    }
    for (const op of ops) {
      const parentPath = op.path.slice(0, -1);
      const key = op.path.at(-1);
      let parent = data;
      for (const seg of parentPath) {
        if (parent[seg] === undefined || parent[seg] === null || typeof parent[seg] !== 'object') parent[seg] = {};
        parent = parent[seg];
      }
      if (op.op === 'set') parent[key] = op.value;
      else if (op.op === 'merge') parent[key] = { ...(parent[key] ?? {}), ...op.value };
      else if (op.op === 'push') {
        if (!Array.isArray(parent[key])) parent[key] = [];
        parent[key].push(op.value);
      } else if (op.op === 'delete') delete parent[key];
      else throw new Error(`unknown op ${op.op}`);
    }
    persist();
    return data;
  }

  function replaceAll(next) {
    if (!next || typeof next !== 'object' || typeof next.schemaVersion !== 'number') throw new Error('not a Meta Ads Academy backup file');
    backup('before-import');
    data = migrate(next);
    persist();
    return data;
  }

  function saveImage(dataUrl) {
    const m = /^data:(image\/[a-z]+);base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl ?? '');
    if (!m || !IMAGE_TYPES[m[1]]) throw new Error('只支持 PNG、JPEG、WebP、GIF 图片');
    const buf = Buffer.from(m[2], 'base64');
    if (buf.length === 0 || buf.length > MAX_IMAGE_BYTES) throw new Error('图片过大（上限 8 MB）');
    const name = `${crypto.createHash('sha256').update(buf).digest('hex').slice(0, 24)}.${IMAGE_TYPES[m[1]]}`;
    const target = path.join(imageDir, name);
    if (!fs.existsSync(target)) fs.writeFileSync(target, buf);
    return name;
  }

  function imagePath(name) {
    return IMAGE_NAME.test(name) && fs.existsSync(path.join(imageDir, name)) ? path.join(imageDir, name) : null;
  }

  /** Full backup: learner data plus every note image (base64), so one file restores everything. */
  function exportAll() {
    const images = {};
    for (const f of fs.readdirSync(imageDir)) if (IMAGE_NAME.test(f)) images[f] = fs.readFileSync(path.join(imageDir, f)).toString('base64');
    return { ...data, images };
  }

  function importAll(next) {
    const { images, ...rest } = next ?? {};
    if (images && typeof images === 'object') {
      for (const [name, b64] of Object.entries(images)) {
        if (IMAGE_NAME.test(name) && typeof b64 === 'string') {
          const target = path.join(imageDir, name);
          if (!fs.existsSync(target)) fs.writeFileSync(target, Buffer.from(b64, 'base64'));
        }
      }
    }
    return replaceAll(rest);
  }

  return { get: () => data, applyOps, replaceAll, backup, file, saveImage, imagePath, exportAll, importAll };
}

function loadNewestBackup(dir) {
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort().reverse();
  for (const f of files) {
    try {
      return JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    } catch {
      /* try older */
    }
  }
  return null;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (c) => {
      body += c;
      if (body.length > 20 * 1024 * 1024) reject(new Error('body too large'));
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function send(res, status, payload, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers });
  res.end(JSON.stringify(payload));
}

export function createApiHandler(store = createStore()) {
  return async function handle(req, res) {
    const url = new URL(req.url, 'http://localhost');
    try {
      if (req.method === 'GET' && url.pathname === '/api/data') return send(res, 200, store.get());
      if (req.method === 'POST' && url.pathname === '/api/ops') {
        const body = await readBody(req);
        store.applyOps(body.ops);
        return send(res, 200, { ok: true, updatedAt: store.get().updatedAt });
      }
      if (req.method === 'GET' && url.pathname === '/api/export') {
        const stamp = new Date().toISOString().slice(0, 10);
        return send(res, 200, store.exportAll(), { 'Content-Disposition': `attachment; filename="meta-ads-academy-backup-${stamp}.json"` });
      }
      if (req.method === 'POST' && url.pathname === '/api/import') {
        const body = await readBody(req);
        store.importAll(body);
        return send(res, 200, store.get());
      }
      if (req.method === 'POST' && url.pathname === '/api/images') {
        const body = await readBody(req);
        const name = store.saveImage(body.dataUrl);
        return send(res, 200, { url: `/api/images/${name}` });
      }
      if (req.method === 'GET' && url.pathname.startsWith('/api/images/')) {
        const file = store.imagePath(url.pathname.slice('/api/images/'.length));
        if (!file) return send(res, 404, { error: 'image not found' });
        const ext = path.extname(file).slice(1);
        res.writeHead(200, { 'Content-Type': ext === 'jpg' ? 'image/jpeg' : `image/${ext}`, 'Cache-Control': 'public, max-age=31536000, immutable' });
        return fs.createReadStream(file).pipe(res);
      }
      if (req.method === 'POST' && url.pathname === '/api/backup') {
        const file = store.backup('manual');
        return send(res, 200, { ok: true, file: file ? path.basename(file) : null });
      }
      return send(res, 404, { error: 'not found' });
    } catch (err) {
      return send(res, 400, { error: String(err?.message ?? err) });
    }
  };
}
