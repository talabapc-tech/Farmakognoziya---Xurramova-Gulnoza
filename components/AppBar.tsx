"use client";

import { TOTAL_TOPICS } from "@/lib/data";
import { CountUp } from "./Motion";
import { useProgress } from "./ProgressProvider";

export default function AppBar() {
  const { done } = useProgress();
  return (
    <header className="bar">
      <div className="col">
        <div className="logo" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 27C5 13 13 5 27 5c0 14-8 22-22 22z" />
            <path d="M5 27 20 12M13 19h5M17 15h5M10 23h5" />
          </svg>
        </div>
        <div style={{ minWidth: 0 }}>
          <b>Farmakognoziya</b>
          <small>va botanika asoslari</small>
        </div>
        <span key={done.length} className="ring" aria-live="polite" aria-label={`${done.length} ta mavzu o'zlashtirilgan`}>
          <CountUp value={done.length} /> / {TOTAL_TOPICS}
        </span>
      </div>
    </header>
  );
}
