import { useCallback, useEffect, useState } from "react";

const safe = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

/** Chapters the reader has finished (saved only in their own browser). */
export function useReadChapters() {
  const [read, setRead] = useState<number[]>(() => JSON.parse(safe.get("ag-read") ?? "[]"));
  const toggle = useCallback((n: number) => setRead((r) => { const next = r.includes(n) ? r.filter((x) => x !== n) : [...r, n]; safe.set("ag-read", JSON.stringify(next)); return next; }), []);
  return { read, toggle };
}

/** Reader text size (px) applied to <html>. */
export function useTextSize() {
  const [size, setSize] = useState<number>(() => Number(safe.get("ag-size") ?? 18));
  useEffect(() => { document.documentElement.style.setProperty("--reader-size", `${size}px`); safe.set("ag-size", String(size)); }, [size]);
  return { size, bigger: () => setSize((s) => Math.min(26, s + 2)), smaller: () => setSize((s) => Math.max(14, s - 2)) };
}
