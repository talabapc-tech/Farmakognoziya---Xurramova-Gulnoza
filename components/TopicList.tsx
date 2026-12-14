"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { groupOf, topics } from "@/lib/data";
import { hasLesson, topicHref } from "@/lib/lessons";
import { useProgress } from "./ProgressProvider";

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

      {shown.length === 0 && <div className="empty">Mavzu topilmadi.</div>}
      <div className="semgrid">
        {([3, 4] as const).map((sem) => {
          const items = shown.filter((t) => t.sem === sem);
          if (items.length === 0) return null;
          return (
            <section key={sem}>
              <div className="sem">
                {sem === 3 ? "III" : "IV"} semestr <span>{items.length} ta mavzu</span>
              </div>
              <div className="gcard list">
                {items.map((t) => {
                  const done = isDone(t.n);
                  return (
                    <Link key={t.n} href={topicHref(t.n)} className={`row ${t.type}${done ? " done" : ""}`}>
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
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
