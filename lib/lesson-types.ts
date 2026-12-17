import type { Question } from "./data";

/** O'simlik monografiyasi: nomi, oilasi, tarkibi, qo'llanilishi va preparatlari (ma'ruza matnlari asosida). */
export interface MonoItem {
  uz: string;
  latin: string;
  /** Dori xom ashyosi qismi: barg, ildiz, meva va hokazo. */
  part: string;
  family?: string;
  tarkib?: string;
  use?: string;
  prep?: string;
  note?: string;
}

/** Darsdagi bitta chizma yoki matn bloki. */
export type Block =
  | { t: "p"; text: string }
  | { t: "list"; title?: string; items: string[] }
  | { t: "note"; kind: "muhim" | "ehtiyot" | "eslab"; text: string }
  | { t: "tree"; title: string; root: string; groups: { name: string; items: string[] }[] }
  | { t: "flow"; title: string; steps: { label: string; sub?: string }[] }
  | { t: "bars"; title: string; unit: string; items: { label: string; value: number; from?: number }[]; note?: string }
  | { t: "cal"; title: string; rows: { label: string; ranges: [number, number][] }[]; note?: string }
  | { t: "table"; title: string; head: string[]; rows: string[][] }
  | { t: "react"; title: string; left: string[]; via?: string; right: string[]; note?: string }
  | { t: "time"; title: string; items: { when: string; what: string }[] }
  | { t: "plants"; title: string; items: { uz: string; latin: string; part: string; use: string }[] }
  | { t: "compare"; title: string; a: { name: string; points: string[] }; b: { name: string; points: string[] } }
  | { t: "scale"; title: string; stops: { label: string; color: string }[]; note?: string }
  | { t: "mono"; title: string; items: MonoItem[] };


export interface Section {
  title: string;
  /** Manba raqamlari (M1...M10). Bo'sh bo'lsa, qism umumiy farmakognoziya bilimi asosida yozilgan. */
  src: number[];
  blocks: Block[];
}

export interface Lesson {
  n: number;
  title: string;
  lead: string;
  minutes: number;
  sections: Section[];
  quiz: Question[];
}
