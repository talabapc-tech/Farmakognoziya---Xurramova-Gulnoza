import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Blocks from "@/components/lesson/Blocks";
import LessonFooter from "@/components/lesson/LessonFooter";
import { LessonToc, ReadProgress } from "@/components/Motion";
import LessonQuiz from "@/components/lesson/LessonQuiz";
import { lessonByN, lessons } from "@/lib/lessons";

export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((l) => ({ n: String(l.n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  const lesson = lessonByN(Number(n));
  return { title: lesson ? `${lesson.n}-dars` : "Dars" };
}

export default async function Page({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const lesson = lessonByN(Number(n));
  if (!lesson) notFound();

  const i = lessons.findIndex((l) => l.n === lesson.n);
  const prev = i > 0 ? { n: lessons[i - 1].n, title: lessons[i - 1].title } : null;
  const next = i < lessons.length - 1 ? { n: lessons[i + 1].n, title: lessons[i + 1].title } : null;
  const quizId = "savollar";

  return (
    <article className="page lesson" aria-label={`${lesson.n}-dars`}>
      <ReadProgress />
      <Link className="back-link" href="/">
        ‹ Mavzular
      </Link>

      <header className="lhead">
        <div className="lmeta">
          <span className="tag N">{lesson.n}-mavzu · nazariy</span>
          <span className="tag">~{lesson.minutes} daqiqa</span>
          <span className="tag">{lesson.sections.length} bo&apos;lim</span>
        </div>
        <h1>{lesson.title}</h1>
        <p className="sub">{lesson.lead}</p>
      </header>

      <div className="lbody">
      <LessonToc
        items={[
          ...lesson.sections.map((x, k) => ({ id: `b${k + 1}`, label: `${k + 1}. ${x.title}` })),
          { id: quizId, label: "Savollar" },
        ]}
      />

      <div className="lcontent">
      {lesson.sections.map((s, k) => (
        <section key={s.title} id={`b${k + 1}`} className="sect">
          <h2>
            <span className="no">{k + 1}</span>
            {s.title}
          </h2>
          <div className={`srcs${s.src.length ? "" : " gen"}`}>
            {s.src.length
              ? `Manba: ${s.src.map((x) => `M${x}`).join(", ")}. Manbada bo'lmagan qismlar umumiy bilimga tayanadi.`
              : "Umumiy farmakognoziya bilimi asosida yozilgan, manba bilan tasdiqlanmagan."}
          </div>
          <Blocks blocks={s.blocks} />
        </section>
      ))}

      <section id={quizId} className="sect">
        <h2>
          <span className="no">?</span>
          O&apos;zingizni sinang
        </h2>
        <LessonQuiz questions={lesson.quiz} />
      </section>

      <LessonFooter n={lesson.n} prev={prev} next={next} />
      </div>
      </div>
    </article>
  );
}
