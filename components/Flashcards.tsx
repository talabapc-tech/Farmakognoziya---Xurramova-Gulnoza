"use client";

import { useState } from "react";
import { vocab } from "@/lib/data";

/** Lotincha lug'at: kartani bossangiz o'zbekchasi chiqadi. */
export default function Flashcards() {
  const [flipped, setFlipped] = useState<Set<string>>(new Set());

  const toggle = (latin: string) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(latin)) next.delete(latin);
      else next.add(latin);
      return next;
    });

  return (
    <div className="fg">
      {vocab.map((t) => {
        const on = flipped.has(t.latin);
        return (
          <button key={t.latin} type="button" className="fc" aria-pressed={on} onClick={() => toggle(t.latin)}>
            <span className="k">{on ? "O'zbekcha" : "Lotincha"}</span>
            <span className={on ? "v" : "v lat"}>{on ? t.uz : t.latin}</span>
          </button>
        );
      })}
    </div>
  );
}
