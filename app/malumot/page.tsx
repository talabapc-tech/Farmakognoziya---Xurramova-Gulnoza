import type { Metadata } from "next";
import { grades, sources, sourceStatus } from "@/lib/data";

export const metadata: Metadata = { title: "Ma'lumot" };

const MAIN_BOOKS = [
  "M.K.Zufarova va boshq. Farmakognoziya va botanika asoslari amaliyoti. Toshkent, 2007.",
  "X.X.Xolmatov, U.A.Axmedov, N.A.Musayeva. Farmakognoziya va botanika asoslari. Toshkent, 2007.",
  "A.N.Yunusxo'jayev. Farmasevtik atamalarning ruscha-o'zbekcha izohli lug'ati. Toshkent, 2004.",
  "A.F.Konev, L.S.Koneva. Narodnaya meditsina. Moskva, 2005.",
];

function Grades({ kind }: { kind: "N" | "A" }) {
  return (
    <div className="in">
      {grades[kind].map((g) => (
        <div key={g.mark} className={`g g${g.mark}`}>
          <b>{g.mark}</b>
          <span>{g.text}</span>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <section className="page two" aria-label="Ma'lumot">
      <h1 className="title">Ma&apos;lumot</h1>

      <div className="box">
        <span>
          <b>Tuzuvchi:</b> Xurramova Gulnoza, Farmatsiya fani o&apos;qituvchisi
        </span>
        <span>Shahrisabz Abu Ali ibn Sino nomidagi Jamoat salomatligi texnikumi</span>
        <span>Mutaxassislik: 50910401 Farmatsiya ishi · Farmasevt assistenti · 2-bosqich</span>
        <span>
          <b>Soatlar:</b> jami 240. Nazariy 40, amaliy 128, mustaqil ish 72. III va IV semestrda 120 soatdan.
        </span>
        <span className="small">Taqrizchi: Qobilov M.N.</span>
      </div>

      <div className="gcard">
      <details className="d">
        <summary>Baholash: nazariy</summary>
        <Grades kind="N" />
      </details>
      <details className="d">
        <summary>Baholash: amaliy</summary>
        <Grades kind="A" />
      </details>

      <details className="d">
        <summary>Manbalar ({sources.length} ta)</summary>
        <div className="in">
          <p className="small">
            Fayllar yuklanmadi, ochiq sahifalarda o&apos;qildi. arxiv.uz matnlari foydalanuvchilar yuklagan, muallifi ko&apos;rsatilmagan va eski ma&apos;lumotlarni o&apos;z ichiga oladi: darslik bilan solishtiring.
          </p>
          <div style={{ display: "grid", gap: 12 }}>
            {sources.map((s) => (
              <div key={s.id} className="src">
                <h3>
                  M{s.id}. {s.title}
                </h3>
                <span className="small">{s.where}</span>
                <span className={`badge ${s.status}`}>{sourceStatus[s.status]}</span>
                {s.note && <span className="small">{s.note}</span>}
                <a className="btn" href={s.url} target="_blank" rel="noopener noreferrer">
                  Ochish
                </a>
              </div>
            ))}
          </div>
        </div>
      </details>

      <details className="d">
        <summary>Dasturdagi asosiy adabiyotlar</summary>
        <div className="in">
          {MAIN_BOOKS.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
      </details>
      </div>
    </section>
  );
}
