"use client";

import { useEffect, useRef, useState } from "react";
import { quiz } from "@/lib/data";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus({ preventScroll: true });
  }, [picked]);

  if (index >= quiz.length) {
    const pct = Math.round((score / quiz.length) * 100);
    const msg =
      pct >= 85 ? "A'lo natija." : pct >= 60 ? "Yaxshi. Xato qilingan mavzularni Bilim bo'limida qayta ko'ring." : "Bilim bo'limini o'qib chiqib, testni qayta ishlang.";
    return (
      <div className="quiz" aria-live="polite">
        <div className="qtop">
          <span>NATIJA</span>
        </div>
        <div className="score">
          {score} / {quiz.length}
        </div>
        <p>{msg}</p>
        {wrong.length > 0 && (
          <div className="expl">
            <b>Qayta ko&apos;ring:</b>
            <br />
            {wrong.map((i) => (
              <div key={i}>• {quiz[i].q}</div>
            ))}
          </div>
        )}
        <button
          type="button"
          className="btn main"
          onClick={() => {
            setIndex(0);
            setScore(0);
            setWrong([]);
            setPicked(null);
          }}
        >
          Qayta boshlash
        </button>
      </div>
    );
  }

  const q = quiz[index];
  const answered = picked !== null;
  const ok = picked === q.answer;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
    else setWrong((w) => [...w, index]);
  };

  return (
    <div className="quiz" aria-live="polite">
      <div className="qtop">
        <span>
          SAVOL {index + 1} / {quiz.length}
        </span>
        <span>To&apos;g&apos;ri: {score}</span>
      </div>
      <div className="prog" aria-hidden="true">
        <i style={{ width: `${(index / quiz.length) * 100}%` }} />
      </div>
      <div className="q">{q.q}</div>
      <div className="opts">
        {q.options.map((o, i) => {
          const state = answered ? (i === q.answer ? " right" : i === picked ? " wrong" : "") : "";
          return (
            <button key={o} type="button" className={`opt${state}`} disabled={answered} onClick={() => choose(i)}>
              <span className="l">{"ABCD".charAt(i)}</span>
              <span>{o}</span>
              {answered && i === q.answer && (
                <span className="s" aria-label="To'g'ri">
                  ✓
                </span>
              )}
              {answered && i === picked && i !== q.answer && (
                <span className="s" aria-label="Noto'g'ri">
                  ✗
                </span>
              )}
            </button>
          );
        })}
      </div>
      {answered && (
        <>
          <div className="expl">
            <b>{ok ? "To'g'ri. " : "Noto'g'ri. "}</b>
            {q.explain}
          </div>
          <button
            ref={nextRef}
            type="button"
            className="btn main"
            onClick={() => {
              setIndex((i) => i + 1);
              setPicked(null);
              window.scrollTo(0, 0);
            }}
          >
            {index === quiz.length - 1 ? "Natijani ko'rish" : "Keyingi savol"}
          </button>
        </>
      )}
    </div>
  );
}
