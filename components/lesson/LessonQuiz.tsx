"use client";

import { useState } from "react";
import type { Question } from "@/lib/data";

/** Dars oxiridagi qisqa savollar: har biri alohida javob beriladi. */
export default function LessonQuiz({ questions }: { questions: Question[] }) {
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const correct = questions.filter((q, i) => picked[i] === q.answer).length;

  return (
    <div className="lquiz">
      {questions.map((q, qi) => {
        const p = picked[qi];
        const done = p !== undefined;
        return (
          <div key={q.q} className="lq">
            <div className="q">
              {qi + 1}. {q.q}
            </div>
            <div className="opts">
              {q.options.map((o, i) => {
                const state = done ? (i === q.answer ? " right" : i === p ? " wrong" : "") : "";
                return (
                  <button key={o} type="button" className={`opt${state}`} disabled={done} onClick={() => setPicked((s) => ({ ...s, [qi]: i }))}>
                    <span className="l">{"ABCD".charAt(i)}</span>
                    <span>{o}</span>
                    {done && i === q.answer && (
                      <span className="s" aria-label="To'g'ri">
                        ✓
                      </span>
                    )}
                    {done && i === p && i !== q.answer && (
                      <span className="s" aria-label="Noto'g'ri">
                        ✗
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {done && (
              <div className="expl" aria-live="polite">
                <b>{p === q.answer ? "To'g'ri. " : "Noto'g'ri. "}</b>
                {q.explain}
              </div>
            )}
          </div>
        );
      })}
      {answered === questions.length && (
        <div className="expl" aria-live="polite">
          <b>
            Natija: {correct} / {questions.length}.
          </b>{" "}
          {correct === questions.length ? "A'lo!" : "Xato qilgan savollar bo'limini qayta o'qing."}
        </div>
      )}
    </div>
  );
}
