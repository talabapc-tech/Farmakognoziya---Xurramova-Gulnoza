import { groups, topics } from "../data";
import type { Lesson, Section } from "../lesson-types";
import { lessonsA } from "./a";
import { lessonsB } from "./b";
import { lessonsC } from "./c";
import { lessonsD } from "./d";
import { extraQuiz } from "./extra";
import { materialsA } from "./materials-a";
import { materialsB } from "./materials-b";
import { materialsC } from "./materials-c";
import { materialsD } from "./materials-d";
import { materialsQuiz } from "./materials-quiz";

/** Kurs materiallari (ma'ruza matnlari) asosida qo'shilgan bo'limlar. Kalit: mavzu raqami. */
const materialSections: Record<number, Section[]> = {
  ...materialsA,
  ...materialsB,
  ...materialsC,
  ...materialsD,
};

export const lessons: Lesson[] = [...lessonsA, ...lessonsB, ...lessonsC, ...lessonsD]
  .map((l) => {
    const more = materialSections[l.n] ?? [];
    return {
      ...l,
      sections: [...l.sections, ...more],
      minutes: l.minutes + more.length * 2,
      quiz: [...l.quiz, ...(extraQuiz[l.n] ?? []), ...(materialsQuiz[l.n] ?? [])],
    };
  })
  .sort((a, b) => a.n - b.n);

export function lessonByN(n: number): Lesson | undefined {
  return lessons.find((l) => l.n === n);
}

export function hasLesson(n: number): boolean {
  return lessons.some((l) => l.n === n);
}

/** Mavzuga tegishli dars: o'zining darsi bo'lsa shu, bo'lmasa (amaliy mavzu) o'sha bo'limning nazariy darsi. */
export function lessonNumberFor(n: number): number | null {
  if (hasLesson(n)) return n;
  const group = topics[n - 1]?.group;
  const same = lessons.find((l) => topics[l.n - 1].group === group);
  return same ? same.n : null;
}

/** Mavzu bosilganda ochiladigan sahifa: nazariy mavzu uchun dars, amaliy mavzu uchun mavzu sahifasi. */
export function topicHref(n: number): string {
  return hasLesson(n) ? `/dars/${n}/` : `/mavzu/${n}/`;
}

export function groupTitleOf(n: number): string {
  const g = groups.find((x) => x.id === topics[n - 1].group);
  return g ? g.title : "";
}
