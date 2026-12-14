import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TopicDone from "@/components/TopicDone";
import { groupOf, topics, TOTAL_TOPICS } from "@/lib/data";
import { hasLesson, lessonNumberFor, topicHref } from "@/lib/lessons";

export const dynamicParams = false;

/** Faqat rasmli darsi yo'q (amaliy) mavzular uchun. */
export function generateStaticParams() {
  return topics.filter((t) => !hasLesson(t.n)).map((t) => ({ n: String(t.n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  return { title: `${n}-mavzu` };
}

export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const { n: raw } = await params;
  const n = Number(raw);
  const topic = topics[n - 1];
  if (!topic || hasLesson(n)) notFound();

  const group = groupOf(topic.group);
  const lessonN = lessonNumberFor(n);

  return (
    <article className="page narrow" aria-label={`${n}-mavzu`}>
      <Link className="back-link" href="/">
        ‹ Mavzular
      </Link>

      <header className="lhead">
        <div className="lmeta">
          <span className={`tag ${topic.type}`}>
            {n}-mavzu · {topic.type === "N" ? "nazariy" : "amaliy"} · {topic.hours} soat
          </span>
          <span className="tag">{topic.sem === 3 ? "III" : "IV"} semestr</span>
          {topic.self > 0 && <span className="tag">Mustaqil · {topic.self} soat</span>}
        </div>
        <h1>{topic.title}</h1>
      </header>

      <div className="box">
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
      </div>

      {lessonN !== null && (
        <Link className="btn main" href={`/dars/${lessonN}/`}>
          Nazariy darsni ochish ({lessonN}-mavzu)
        </Link>
      )}
      <Link className={`btn${lessonN === null ? " main" : ""}`} href={`/bilim/#k-${group.card}`}>
        Bilim kartasini ochish
      </Link>
      <TopicDone n={n} />

      <div className="pn">
        {n > 1 ? (
          <Link className="btn" href={topicHref(n - 1)}>
            ‹ {n - 1}-mavzu
          </Link>
        ) : (
          <span />
        )}
        {n < TOTAL_TOPICS ? (
          <Link className="btn" href={topicHref(n + 1)}>
            {n + 1}-mavzu ›
          </Link>
        ) : (
          <span />
        )}
      </div>
    </article>
  );
}
