"use client";

import { useEffect, useRef, useState } from "react";
import { bank, type BankQuestion } from "@/lib/bank";
import { lessons } from "@/lib/lessons";
import { Confetti, CountUp } from "./Motion";

interface Item extends BankQuestion {
  /** Variantlar aralashtirilgandan keyingi to'g'ri javob indeksi. */
  correct: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Savollar tartibini va har savolning variantlarini aralashtiradi. */
function prepare(qs: BankQuestion[]): Item[] {
  return shuffle(qs).map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map((i) => q.options[i]), correct: order.indexOf(q.answer) };
  });
}

const COUNTS = [10, 20, 30];

export default function Quiz() {
  const [items, setItems] = useState<Item[] | null>(null);
  const [label, setLabel] = useState("");
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [wrong, setWrong] = useState<Item[]>([]);
  const [count, setCount] = useState(20);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (picked !== null) nextRef.current?.focus({ preventScroll: true });
  }, [picked]);

  const start = (qs: BankQuestion[], name: string) => {
    setItems(prepare(qs));
    setLabel(name);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setWrong([]);
    window.scrollTo(0, 0);
  };
  const reset = () => {
    setItems(null);
    window.scrollTo(0, 0);
  };

  /* ---------- tanlash ekrani ---------- */
  if (!items) {
    return (
      <div className="qsetup">
        <section className="qopt">
          <h2>Aralash test</h2>
          <p className="sub">Barcha mavzulardan tasodifiy savollar. Tartib va variantlar har safar o&apos;zgaradi.</p>
          <div className="chips" role="group" aria-label="Savollar soni">
            {COUNTS.map((c) => (
              <button key={c} type="button" className="chip" aria-pressed={count === c} onClick={() => setCount(c)}>
                {c} ta
              </button>
            ))}
          </div>
          <button type="button" className="btn main" onClick={() => start(shuffle(bank).slice(0, count), `Aralash, ${count} ta`)}>
            Boshlash
          </button>
        </section>

        <section className="qopt">
          <h2>Barcha savollar</h2>
          <p className="sub">Bankdagi hamma {bank.length} ta savol, tasodifiy tartibda.</p>
          <button type="button" className="btn" onClick={() => start(bank, `Barcha ${bank.length} ta`)}>
            {bank.length} ta savolni boshlash
          </button>
        </section>

        <section className="qopt wide">
          <h2>Mavzu bo&apos;yicha</h2>
          <p className="sub">Bitta mavzuni takrorlash uchun. Har mavzuda 5 ta savol.</p>
          <div className="topic-pick">
            {lessons.map((l) => (
              <button key={l.n} type="button" className="pick" onClick={() => start(bank.filter((b) => b.lesson === l.n), `${l.n}-mavzu`)}>
                <b>{l.n}</b>
                <span>{l.title}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    );
  }

  /* ---------- natija ---------- */
  if (index >= items.length) {
    const pct = Math.round((score / items.length) * 100);
    const msg =
      pct >= 85 ? "A'lo natija." : pct >= 60 ? "Yaxshi. Xato qilingan mavzularni Bilim bo'limida va darslarda qayta ko'ring." : "Mavzu darslarini o'qib chiqib, testni qayta ishlang.";
    return (
      <div className="quiz" aria-live="polite">
        {pct >= 85 && <Confetti />}
        <div className="qtop">
          <span>NATIJA · {label}</span>
        </div>
        <div className="score">
          <CountUp value={score} from={0} /> / {items.length} <small>({pct}%)</small>
        </div>
        <p>{msg}</p>
        {wrong.length > 0 && (
          <div className="expl">
            <b>Qayta ko&apos;ring:</b>
            {wrong.map((w) => (
              <div key={w.q}>
                • {w.q} <span className="small">({w.topic})</span>
              </div>
            ))}
          </div>
        )}
        <div className="qactions">
          {wrong.length > 0 && (
            <button type="button" className="btn main" onClick={() => start(wrong, "Xatolar ustida ishlash")}>
              Xatolar ustida ishlash ({wrong.length})
            </button>
          )}
          <button type="button" className={`btn${wrong.length ? "" : " main"}`} onClick={() => start(items, label)}>
            Shu testni qayta boshlash
          </button>
          <button type="button" className="btn" onClick={reset}>
            Boshqa test tanlash
          </button>
        </div>
      </div>
    );
  }

  /* ---------- savol ---------- */
  const q = items[index];
  const answered = picked !== null;
  const ok = picked === q.correct;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    if (i === q.correct) setScore((s) => s + 1);
    else setWrong((w) => [...w, q]);
  };

  return (
    <div className="quiz" aria-live="polite">
      <div className="qtop">
        <span>
          SAVOL {index + 1} / {items.length} · {q.topic}
        </span>
        <span>To&apos;g&apos;ri: {score}</span>
      </div>
      <div className="prog" aria-hidden="true">
        <i style={{ width: `${(index / items.length) * 100}%` }} />
      </div>
      <div className="q" key={`q${index}`}>
        {q.q}
      </div>
      <div className="opts" key={`o${index}`}>
        {q.options.map((o, i) => {
          const state = answered ? (i === q.correct ? " right" : i === picked ? " wrong" : "") : "";
          return (
            <button key={o} type="button" className={`opt${state}`} disabled={answered} onClick={() => choose(i)}>
              <span className="l">{"ABCD".charAt(i)}</span>
              <span>{o}</span>
              {answered && i === q.correct && (
                <span className="s" aria-label="To'g'ri">
                  ✓
                </span>
              )}
              {answered && i === picked && i !== q.correct && (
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
          <div className="qactions">
            <button
              ref={nextRef}
              type="button"
              className="btn main"
              onClick={() => {
                setIndex((n) => n + 1);
                setPicked(null);
                window.scrollTo(0, 0);
              }}
            >
              {index === items.length - 1 ? "Natijani ko'rish" : "Keyingi savol"}
            </button>
            <button type="button" className="btn" onClick={reset}>
              Testni to&apos;xtatish
            </button>
          </div>
        </>
      )}
    </div>
  );
}
