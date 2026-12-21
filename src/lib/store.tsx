import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { LearnerData, Op } from './types';
import { applyOps } from './ops';

type SaveState = 'idle' | 'saving' | 'saved' | 'offline';
const PENDING_KEY = 'maa.pendingOps';

interface Store {
  data: LearnerData | null;
  error: string | null;
  saveState: SaveState;
  apply: (ops: Op[]) => void;
  reload: () => Promise<void>;
}

const Ctx = createContext<Store | null>(null);

function readPending(): Op[] {
  try {
    return JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
  } catch {
    return [];
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<LearnerData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const queue = useRef<Op[]>([]);
  const flushing = useRef(false);

  const flush = useCallback(async () => {
    if (flushing.current) return;
    const pending = [...readPending(), ...queue.current];
    queue.current = [];
    if (pending.length === 0) return;
    // Persist locally first so nothing is lost if the server is down or the tab closes.
    localStorage.setItem(PENDING_KEY, JSON.stringify(pending));
    flushing.current = true;
    setSaveState('saving');
    try {
      const res = await fetch('/api/ops', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ops: pending }) });
      if (!res.ok) throw new Error((await res.json()).error ?? res.statusText);
      localStorage.removeItem(PENDING_KEY);
      setSaveState('saved');
    } catch {
      setSaveState('offline');
    } finally {
      flushing.current = false;
    }
  }, []);

  const reload = useCallback(async () => {
    try {
      const res = await fetch('/api/data');
      if (!res.ok) throw new Error(res.statusText);
      let server: LearnerData = await res.json();
      const pending = readPending();
      if (pending.length) server = applyOps(server, pending);
      setData(server);
      setError(null);
      if (pending.length) flush();
    } catch (e) {
      setError('无法连接本地数据服务。请确认通过 npm run dev 或 npm start 启动网站。');
    }
  }, [flush]);

  useEffect(() => {
    reload();
  }, [reload]);

  useEffect(() => {
    const t = setInterval(() => {
      if (readPending().length) flush();
    }, 5000);
    const onHide = () => {
      if (queue.current.length) localStorage.setItem(PENDING_KEY, JSON.stringify([...readPending(), ...queue.current]));
    };
    window.addEventListener('beforeunload', onHide);
    return () => {
      clearInterval(t);
      window.removeEventListener('beforeunload', onHide);
    };
  }, [flush]);

  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const apply = useCallback(
    (ops: Op[]) => {
      setData((d) => (d ? applyOps(d, ops) : d));
      queue.current.push(...ops);
      setSaveState('saving');
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, 400);
    },
    [flush],
  );

  const value = useMemo(() => ({ data, error, saveState, apply, reload }), [data, error, saveState, apply, reload]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore outside provider');
  return s;
}
