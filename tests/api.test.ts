import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
// @ts-expect-error plain ESM module
import { createStore } from '../server/api.mjs';

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'maa-'));

describe('learner data store', () => {
  it('persists ops atomically and reloads them', () => {
    const dir = tmp();
    const s = createStore(dir);
    s.applyOps([{ op: 'set', path: ['notes', 'l01'], value: { content: 'hello', updatedAt: 'now' } }, { op: 'push', path: ['attempts'], value: { id: 'a1' } }]);
    const again = createStore(dir);
    expect(again.get().notes.l01.content).toBe('hello');
    expect(again.get().attempts).toHaveLength(1);
  });
  it('rejects unknown roots and prototype pollution', () => {
    const s = createStore(tmp());
    expect(() => s.applyOps([{ op: 'set', path: ['evil'], value: 1 }])).toThrow();
    expect(() => s.applyOps([{ op: 'set', path: ['notes', '__proto__', 'x'], value: 1 }])).toThrow();
  });
  it('keeps unknown learner data when content changes (data keyed by id)', () => {
    const dir = tmp();
    const s = createStore(dir);
    s.applyOps([{ op: 'set', path: ['lessons', 'removed-lesson', 'startedAt'], value: 't' }]);
    expect(createStore(dir).get().lessons['removed-lesson'].startedAt).toBe('t');
  });
  it('recovers from a corrupt file using the newest backup without deleting the corrupt copy', () => {
    const dir = tmp();
    const s = createStore(dir);
    s.applyOps([{ op: 'set', path: ['notes', 'l01'], value: { content: 'v1', updatedAt: '' } }]);
    s.backup('manual');
    fs.writeFileSync(path.join(dir, 'learner-data.json'), '{broken');
    const r = createStore(dir);
    expect(r.get().notes.l01.content).toBe('v1');
    expect(fs.readdirSync(dir).some((f) => f.includes('corrupt'))).toBe(true);
  });
  it('backs up before import and rejects non-backup files', () => {
    const dir = tmp();
    const s = createStore(dir);
    s.applyOps([{ op: 'set', path: ['notes', 'l01'], value: { content: 'mine', updatedAt: '' } }]);
    expect(() => s.replaceAll({ foo: 1 })).toThrow();
    s.replaceAll({ schemaVersion: 1, notes: { l02: { content: 'imported', updatedAt: '' } } });
    expect(s.get().notes.l02.content).toBe('imported');
    expect(s.get().attempts).toEqual([]);
    expect(fs.readdirSync(path.join(dir, 'backups')).some((f) => f.includes('before-import'))).toBe(true);
  });

  it('stores note images content-addressed and includes them in full export/import', () => {
    const png = 'data:image/png;base64,' + Buffer.from('fake-png-bytes').toString('base64');
    const a = createStore(tmp());
    const name = a.saveImage(png);
    expect(name).toMatch(/^[a-f0-9]{24}\.png$/);
    expect(a.saveImage(png)).toBe(name); // same bytes → same file
    expect(a.imagePath(name)).toBeTruthy();
    expect(a.imagePath('../learner-data.json')).toBeNull();
    expect(() => a.saveImage('data:text/html;base64,PGh0bWw+')).toThrow();
    const exported = a.exportAll();
    expect(Object.keys(exported.images)).toEqual([name]);
    const b = createStore(tmp());
    b.importAll(exported);
    expect(b.imagePath(name)).toBeTruthy();
    expect(b.get().images).toBeUndefined(); // images are files, not part of learner-data.json
  });
});

