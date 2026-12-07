'use client';

import { useCallback, useSyncExternalStore } from 'react';

/** The visitor's collection: style slugs, kept for the session so it survives a click-in and back. */
const KEY = 'member-threads-collection';
const EMPTY: string[] = [];
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try { cache = JSON.parse(sessionStorage.getItem(KEY) ?? '[]'); } catch { cache = []; }
  return cache!;
}
function write(next: string[]) {
  cache = next;
  try { sessionStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: memory only */ }
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => { listeners.add(l); return () => listeners.delete(l); };

export function useCollection() {
  const picked = useSyncExternalStore(subscribe, read, () => EMPTY);
  const toggle = useCallback((slug: string) => {
    const all = read();
    write(all.includes(slug) ? all.filter((s) => s !== slug) : [...all, slug]);
  }, []);
  const clear = useCallback(() => write([]), []);
  return { picked, toggle, clear };
}
