"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

const KEY = "farm-done";

interface ProgressValue {
  done: number[];
  isDone: (n: number) => boolean;
  toggle: (n: number) => void;
}

const Ctx = createContext<ProgressValue>({ done: [], isDone: () => false, toggle: () => {} });

/** O'zlashtirilgan mavzular. Faqat shu qurilmadagi brauzerda (localStorage) saqlanadi. */
export function ProgressProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState<number[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) setDone(parsed.filter((x): x is number => typeof x === "number"));
    } catch {
      /* brauzer saqlashni bermasa, belgilar shu seans uchun ishlaydi */
    }
  }, []);

  const toggle = useCallback((n: number) => {
    setDone((prev) => {
      const next = prev.includes(n) ? prev.filter((x) => x !== n) : [...prev, n];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* e'tiborsiz */
      }
      return next;
    });
  }, []);

  const isDone = useCallback((n: number) => done.includes(n), [done]);
  const value = useMemo(() => ({ done, isDone, toggle }), [done, isDone, toggle]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useProgress = () => useContext(Ctx);
