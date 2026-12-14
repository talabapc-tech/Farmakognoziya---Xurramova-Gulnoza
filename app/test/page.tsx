import type { Metadata } from "next";
import Quiz from "@/components/Quiz";
import { quiz } from "@/lib/data";

export const metadata: Metadata = { title: "Test" };

export default function Page() {
  return (
    <section className="page" aria-label="Test">
      <div>
        <h1 className="title">Test</h1>
        <p className="sub">{quiz.length} savol. Har javobdan keyin izoh chiqadi.</p>
      </div>
      <Quiz />
    </section>
  );
}
