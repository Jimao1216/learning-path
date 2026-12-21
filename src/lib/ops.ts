import type { Op } from './types';

/** Pure, immutable version of the server's op application (kept in sync with server/api.mjs). */
export function applyOps<T extends object>(data: T, ops: Op[]): T {
  const next: any = structuredClone(data);
  for (const op of ops) {
    let parent = next;
    for (const seg of op.path.slice(0, -1)) {
      if (parent[seg] == null || typeof parent[seg] !== 'object') parent[seg] = {};
      parent = parent[seg];
    }
    const key = op.path[op.path.length - 1];
    if (op.op === 'set') parent[key] = op.value;
    else if (op.op === 'merge') parent[key] = { ...(parent[key] ?? {}), ...op.value };
    else if (op.op === 'push') parent[key] = [...(Array.isArray(parent[key]) ? parent[key] : []), op.value];
    else if (op.op === 'delete') delete parent[key];
  }
  return next;
}
