import { quiz, type Question } from "./data";
import { lessons } from "./lessons";

export interface BankQuestion extends Question {
  /** Savol qaysi mavzuga tegishli (ko'rsatish uchun). */
  topic: string;
  /** Dars raqami, umumiy savollar uchun null. */
  lesson: number | null;
}

/** Barcha savollar: umumiy 13 ta va har darsning savollari. */
export const bank: BankQuestion[] = [
  ...quiz.map((q) => ({ ...q, topic: "Umumiy", lesson: null })),
  ...lessons.flatMap((l) => l.quiz.map((q) => ({ ...q, topic: `${l.n}-mavzu`, lesson: l.n }))),
];
