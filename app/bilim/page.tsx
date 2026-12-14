import type { Metadata } from "next";
import Cards from "@/components/Cards";
import Flashcards from "@/components/Flashcards";

export const metadata: Metadata = { title: "Bilim" };

export default function Page() {
  return (
    <section className="page" aria-label="Bilim">
      <div>
        <h1 className="title">Bilim</h1>
        <p className="sub">Manbalardan yig&apos;ilgan qisqa kartalar.</p>
      </div>
      <Cards />
      <h2 style={{ fontSize: 20, paddingTop: 8 }}>Lotincha lug&apos;at</h2>
      <p className="sub">Kartani bosing, o&apos;zbekchasi chiqadi.</p>
      <Flashcards />
    </section>
  );
}
