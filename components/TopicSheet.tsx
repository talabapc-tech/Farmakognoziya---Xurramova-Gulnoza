"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { groupOf, topics, TOTAL_TOPICS } from "@/lib/data";
import { lessonNumberFor } from "@/lib/lessons";
import { useProgress } from "./ProgressProvider";

interface Props {
  n: number;
  onClose: () => void;
  onSelect: (n: number) => void;
}

/** Mavzu tafsiloti: native <dialog> (Escape, fokus tuzog'i va orqa fon brauzer tomonidan boshqariladi). */
export default function TopicSheet({ n, onClose, onSelect }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const { isDone, toggle } = useProgress();
  const topic = topics[n - 1];
  const group = groupOf(topic.group);
  const done = isDone(n);
  const lessonN = lessonNumberFor(n);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!d.open) d.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [n]);

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={`${n}-mavzu`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      <div className="sheet-in">
        <div className="grab" />
        <div className="shead">
          <h2>
            {n}. {topic.title}
          </h2>
          <button type="button" className="x" aria-label="Yopish" onClick={() => ref.current?.close()}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="tags">
          <span className={`tag ${topic.type}`}>
            {topic.type === "N" ? "Nazariy" : "Amaliy"} · {topic.hours} soat
          </span>
          {topic.self > 0 && <span className="tag">Mustaqil · {topic.self} soat</span>}
          <span className="tag">{topic.sem === 3 ? "III" : "IV"} semestr</span>
        </div>
        <div className="kv">
          <b>Bo&apos;lim</b>
          <span>{group.title}</span>
        </div>
        {topic.task && (
          <div className="kv">
            <b>Mustaqil ish topshirig&apos;i</b>
            <span>{topic.task}</span>
          </div>
        )}
        {lessonN !== null && (
          <Link className="btn main" href={`/dars/${lessonN}/`}>
            {lessonN === n ? "Rasmli darsni ochish" : `Nazariy darsni ochish (${lessonN}-mavzu)`}
          </Link>
        )}
        <Link className={`btn${lessonN === null ? " main" : ""}`} href={`/bilim/#k-${group.card}`}>
          Bilim kartasini ochish
        </Link>
        <button type="button" className={`btn${done ? " ok" : ""}`} aria-pressed={done} onClick={() => toggle(n)}>
          {done ? "✓ O'zlashtirildi" : "O'zlashtirdim"}
        </button>
        <div className="pn">
          <button type="button" className="btn" disabled={n === 1} onClick={() => onSelect(n - 1)}>
            ‹ Oldingi
          </button>
          <button type="button" className="btn" disabled={n === TOTAL_TOPICS} onClick={() => onSelect(n + 1)}>
            Keyingi ›
          </button>
        </div>
      </div>
    </dialog>
  );
}
