"use client";

import Link from "next/link";
import { useProgress } from "../ProgressProvider";

interface Props {
  n: number;
  prev: { n: number; title: string } | null;
  next: { n: number; title: string } | null;
}

export default function LessonFooter({ n, prev, next }: Props) {
  const { isDone, toggle } = useProgress();
  const done = isDone(n);
  return (
    <div className="lfoot">
      <button type="button" className={`btn${done ? " ok" : " main"}`} aria-pressed={done} onClick={() => toggle(n)}>
        {done ? "✓ O'zlashtirildi" : "Mavzuni o'zlashtirdim"}
      </button>
      <div className="pn">
        {prev ? (
          <Link className="btn" href={`/dars/${prev.n}/`}>
            ‹ {prev.n}-dars
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="btn" href={`/dars/${next.n}/`}>
            {next.n}-dars ›
          </Link>
        ) : (
          <span />
        )}
      </div>
      <Link className="btn" href="/">
        Mavzular ro&apos;yxatiga qaytish
      </Link>
    </div>
  );
}
