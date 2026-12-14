import type { Metadata } from "next";
import Quiz from "@/components/Quiz";
import { bank } from "@/lib/bank";

export const metadata: Metadata = { title: "Test" };

export default function Page() {
  return (
    <section className="page" aria-label="Test">
      <div>
        <h1 className="title">Test</h1>
        <p className="sub">{bank.length} ta savol. Har javobdan keyin izoh chiqadi.</p>
      </div>
      <Quiz />
    </section>
  );
}
