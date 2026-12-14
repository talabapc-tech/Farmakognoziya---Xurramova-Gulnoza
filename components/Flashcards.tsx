"use client";

import { useState } from "react";
import { vocab } from "@/lib/data";

/** Lotincha lug'at: karta 3D aylanadi, orqasida o'zbekchasi. */
export default function Flashcards() {
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const [all, setAll] = useState(false);

  const toggle = (latin: string) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(latin)) next.delete(latin);
      else next.add(latin);
      return next;
    });

  const flipAll = () => {
    const next = !all;
    setAll(next);
    setFlipped(next ? new Set(vocab.map((t) => t.latin)) : new Set());
  };

  return (
    <>
      <button type="button" className="btn" onClick={flipAll}>
        {all ? "Hammasini lotinchaga qaytarish" : "Hammasini aylantirish"}
      </button>
      <div className="fg">
        {vocab.map((t) => {
          const on = flipped.has(t.latin);
          return (
            <button key={t.latin} type="button" className={`fc${on ? " flipped" : ""}`} aria-pressed={on} onClick={() => toggle(t.latin)}>
              <span className="fcin">
                <span className="face front" aria-hidden={on}>
                  <span className="k">Lotincha</span>
                  <span className="v lat">{t.latin}</span>
                </span>
                <span className="face back" aria-hidden={!on}>
                  <span className="k">O&apos;zbekcha</span>
                  <span className="v">{t.uz}</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
