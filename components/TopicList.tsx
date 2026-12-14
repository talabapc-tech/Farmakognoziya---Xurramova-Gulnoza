"use client";

import { Fragment, useMemo, useState } from "react";
import { groupOf, topics } from "@/lib/data";
import { hasLesson } from "@/lib/lessons";
import { useProgress } from "./ProgressProvider";
import TopicSheet from "./TopicSheet";

type Filter = "all" | "N" | "A" | "D";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Hammasi" },
  { id: "N", label: "Nazariy" },
  { id: "A", label: "Amaliy" },
  { id: "D", label: "Qolganlari" },
];

export default function TopicList() {
  const { isDone } = useProgress();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(null);

  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () =>
      topics.filter((t) => {
        if (filter === "N" || filter === "A") {
          if (t.type !== filter) return false;
        }
        if (filter === "D" && isDone(t.n)) return false;
        if (q && !`${t.title} ${groupOf(t.group).title}`.toLowerCase().includes(q)) return false;
        return true;
      }),
    [filter, q, isDone],
  );

  return (
    <>
      <input
        className="search"
        type="search"
        placeholder="Qidirish: zig'ir, alkaloid, eman..."
        aria-label="Mavzuni qidirish"
        autoComplete="off"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="chips" role="group" aria-label="Turi">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="list">
        {shown.length === 0 && <div className="empty">Mavzu topilmadi.</div>}
        {shown.map((t, i) => {
          const done = isDone(t.n);
          const newSem = i === 0 || shown[i - 1].sem !== t.sem;
          return (
            <Fragment key={t.n}>
              {newSem && <div className="sem">{t.sem === 3 ? "III" : "IV"} semestr</div>}
              <button type="button" className={`row ${t.type}${done ? " done" : ""}`} onClick={() => setOpen(t.n)}>
                <span className="n">{t.n}</span>
                <span>
                  <span className="t">{t.title}</span>
                  <span className="m">
                    {t.type === "N" ? "Nazariy" : "Amaliy"} · {t.hours} soat{t.self > 0 ? ` · mustaqil ${t.self} s` : ""}
                    {hasLesson(t.n) && <span className="badge-d">rasmli dars</span>}
                  </span>
                </span>
                <span className="c" aria-hidden="true">
                  ✓
                </span>
              </button>
            </Fragment>
          );
        })}
      </div>

      {open !== null && <TopicSheet n={open} onClose={() => setOpen(null)} onSelect={setOpen} />}
    </>
  );
}
