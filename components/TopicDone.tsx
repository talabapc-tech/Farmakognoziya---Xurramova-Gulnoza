"use client";

import { useProgress } from "./ProgressProvider";

export default function TopicDone({ n }: { n: number }) {
  const { isDone, toggle } = useProgress();
  const done = isDone(n);
  return (
    <button type="button" className={`btn${done ? " ok" : ""}`} aria-pressed={done} onClick={() => toggle(n)}>
      {done ? "✓ O'zlashtirildi" : "O'zlashtirdim"}
    </button>
  );
}
