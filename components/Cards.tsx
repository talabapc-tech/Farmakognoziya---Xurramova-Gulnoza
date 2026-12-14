"use client";

import { useEffect, useState } from "react";
import { cardOrder, cards, type CardId } from "@/lib/data";

function sourceList(id: CardId): string {
  const set = new Set<number>();
  cards[id].facts.forEach((f) => f.src.forEach((s) => set.add(s)));
  return [...set].sort((a, b) => a - b).map((n) => `M${n}`).join(", ");
}

/** Bilim kartalari. `/bilim/#k-alk` kabi havola tegishli kartani ochadi. Ochilish silliq (balandlik animatsiyasi). */
export default function Cards() {
  const [open, setOpen] = useState<Partial<Record<CardId, boolean>>>({});

  useEffect(() => {
    const apply = () => {
      const id = window.location.hash.replace(/^#k-/, "") as CardId;
      if (!window.location.hash.startsWith("#k-") || !cards[id]) return;
      setOpen((o) => ({ ...o, [id]: true }));
      window.setTimeout(() => document.getElementById(`k-${id}`)?.scrollIntoView({ block: "start", behavior: "smooth" }), 80);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return (
    <div className="gcard">
      {cardOrder.map((id) => {
        const c = cards[id];
        const isOpen = !!open[id];
        return (
          <div key={id} id={`k-${id}`} className={`acc${isOpen ? " open" : ""}`}>
            <button type="button" aria-expanded={isOpen} aria-controls={`kb-${id}`} onClick={() => setOpen((o) => ({ ...o, [id]: !o[id] }))}>
              <span>{c.title}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <div className="accwrap" id={`kb-${id}`} inert={!isOpen}>
              <div className="in">
                <div className="inner">
                  <ul>
                    {c.facts.map((f) => (
                      <li key={f.text}>{f.text}</li>
                    ))}
                  </ul>
                  {c.note && <div className="note">{c.note}</div>}
                  <div className="from">Manba: {sourceList(id)} (Ma&apos;lumot bo&apos;limida)</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
