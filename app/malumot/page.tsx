import type { Metadata } from "next";
import { grades, sources, sourceStatus } from "@/lib/data";

export const metadata: Metadata = { title: "Ma'lumot" };

const LECTURE_BOOKS = [
  "X.X.Xolmatov, O'.A.Ahmedov. Farmakognoziya: darslik. Toshkent, Ibn Sino nomidagi NMB, 1995.",
  "А.А.Долгова, Е.Я.Ладыгина. Руководство к практическим занятиям по фармакогнозии. М.: Медицина, 1977.",
  "Р.Л.Хазанович, Н.З.Алимходжаева. Курс лекций по фармакогнозии с основами биохимии лекарственных растений. Ташкент: Медицина УзССР, 1987.",
  "Д.А.Муравьева. Фармакогнозия: учебник. М.: Медицина, 1991.",
  "И.Э.Акопов. Важнейшие отечественные лекарственные растения и их применение. Ташкент: Медицина, 1986.",
  "Государственная фармакопея СССР, вып. 1, 2: общие методы анализа, лекарственное растительное сырьё. 11-е изд. М.: Медицина, 1987, 1989.",
  "Abu Ali Ibn Sino. Tib qonunlari, II kitob. Toshkent, 1982.",
];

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
            M1–M10: fayllar yuklanmadi, ochiq sahifalarda o&apos;qildi. M11 va M12 kurs materiallari (ma&apos;ruza matnlari va taqdimotlar), ular uchun havola yo&apos;q. arxiv.uz matnlari foydalanuvchilar yuklagan, muallifi ko&apos;rsatilmagan va eski ma&apos;lumotlarni o&apos;z ichiga oladi: darslik bilan solishtiring.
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
                {s.url && (
                  <a className="btn" href={s.url} target="_blank" rel="noopener noreferrer">
                    Ochish
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </details>

      <details className="d">
        <summary>Ma&apos;ruza matnlarida keltirilgan adabiyotlar</summary>
        <div className="in">
          <p className="small">Ma&apos;ruza matnlarining oxiridagi ro&apos;yxatlardan jamlandi. Ularni tekshirib, kerak bo&apos;lsa tahrirlash mumkin.</p>
          {LECTURE_BOOKS.map((b) => (
            <span key={b}>{b}</span>
          ))}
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
