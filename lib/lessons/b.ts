import type { Lesson } from "../lesson-types";

/** 14, 17, 20, 23, 25-mavzu darslari. */
export const lessonsB: Lesson[] = [
  {
    n: 14,
    title: "Tarkibida terpenoidlar saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Izopren birligidan tuzilgan moddalar: efir moylari va ularni saqlovchi o'simliklar.",
    minutes: 8,
    sections: [
      {
        title: "Terpenoidlar nima?",
        src: [],
        blocks: [
          { t: "p", text: "Terpenoidlar besh uglerodli izopren birligidan tuzilgan moddalar. Birliklar soniga qarab ular sinflarga bo'linadi." },
          {
            t: "bars",
            title: "Uglerod atomlari soni (izopren × 5)",
            unit: "C",
            items: [
              { label: "Monoterpenlar", value: 10 },
              { label: "Seskviterpenlar", value: 15 },
              { label: "Diterpenlar", value: 20 },
              { label: "Triterpenlar", value: 30 },
              { label: "Tetraterpenlar (karotinoidlar)", value: 40 },
            ],
            note: "Efir moylari asosan mono- va seskviterpenlardan iborat.",
          },
        ],
      },
      {
        title: "Efir moylari",
        src: [7],
        blocks: [
          { t: "p", text: "Efir moylari uchuvchan, o'ziga xos hidli suyuqliklar. Ular suvda deyarli erimaydi, suv bug'i bilan haydaladi va o'simlikda maxsus bezlarda to'planadi." },
          {
            t: "flow",
            title: "Efir moyini suv bug'i bilan haydash",
            steps: [
              { label: "Xom ashyoni apparatga solish" },
              { label: "Suv bug'i o'tkazish", sub: "Bug' bilan birga efir moyi ham uchadi." },
              { label: "Sovutish (kondensatsiya)" },
              { label: "Moy va suvni ajratish", sub: "Moy suv ustida yoki ostida alohida qatlam hosil qiladi." },
            ],
          },
          { t: "note", kind: "muhim", text: "Efir moyli xom ashyo past haroratda quritiladi, aks holda moy uchib ketadi." },
        ],
      },
      {
        title: "Asosiy o'simliklar",
        src: [7],
        blocks: [
          {
            t: "plants",
            title: "Dasturdagi efir moyli xom ashyolar",
            items: [
              { uz: "Qalampir yalpiz", latin: "Mentha piperita", part: "Barg", use: "Mentol saqlaydi: spazmni qaytaradi, sovutuvchi, og'riq qoldiruvchi." },
              { uz: "Moychechak", latin: "Matricaria chamomilla", part: "Gul", use: "Yallig'lanishga qarshi, spazmolitik." },
              { uz: "Evkalipt", latin: "Eucalyptus", part: "Barg", use: "Antiseptik, nafas yo'llari kasalliklarida." },
              { uz: "Valeriana", latin: "Valeriana officinalis", part: "Ildizpoya va ildiz", use: "Tinchlantiruvchi." },
              { uz: "Arpabodiyon, kashnich, dorixona ukropi", latin: "Apiaceae oilasi", part: "Meva", use: "Efir moyi (masalan anetol) saqlaydi: shamol haydovchi, hazmni yaxshilaydi." },
            ],
          },
        ],
      },
      {
        title: "Tahlil va qo'llash",
        src: [],
        blocks: [
          {
            t: "table",
            title: "Efir moyli xom ashyoni tekshirish",
            head: ["Usul", "Nimani ko'rsatadi"],
            rows: [
              ["Hid va ta'm", "O'ziga xos hid moyning borligini bildiradi (zaharsiz mahsulotlarda)."],
              ["Mikroskop", "Efir moyi bezlari va yo'llari ko'rinadi."],
              ["Efir moyi miqdori", "Suv bug'i bilan haydab, hajm bo'yicha foizi aniqlanadi."],
              ["NTX", "Moyning tarkibiy qismlari taqqoslanadi."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Monoterpenlar nechta uglerod atomidan iborat?", options: ["5", "10", "15", "30"], answer: 1, explain: "Ikki izopren birligi, ya'ni 10 ta uglerod." },
      { q: "Efir moyli xom ashyo qanday haroratda quritiladi?", options: ["Yuqori", "Past", "Quritilmaydi", "Muzlatib"], answer: 1, explain: "Yuqori haroratda efir moyi uchib ketadi." },
      { q: "Qalampir yalpiz bargining asosiy faol moddasi qaysi?", options: ["Atropin", "Mentol", "Arbutin", "Amigdalin"], answer: 1, explain: "Mentol sovutuvchi va spazmni qaytaruvchi ta'sir beradi." },
    ],
  },

  {
    n: 17,
    title: "Tarkibida alkaloid saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Alkaloidlar nima, qanday sinflarga bo'linadi, qanday aniqlanadi va nega zaharli.",
    minutes: 9,
    sections: [
      {
        title: "Alkaloid nima?",
        src: [4],
        blocks: [
          { t: "p", text: "Alkaloidlar azot saqlovchi, asos xossali, organizmga kuchli ta'sir qiladigan organik birikmalar. Nomi arabcha alkali (ishqor) va yunoncha eidos (o'xshash) so'zlaridan olingan." },
          {
            t: "time",
            title: "Qisqa tarix",
            items: [
              { when: "1806", what: "Sertyurner morfinni kristall holda ajratib oldi (nomi 1811 yilda berilgan)." },
              { when: "1819", what: "Meysner sabadilladan alkaloid ajratdi." },
            ],
          },
          {
            t: "bars",
            title: "Alkaloidlarning tarqalishi",
            unit: "%",
            items: [
              { label: "Alkaloid uchraydigan yuqori o'simlik oilalari (taxminan)", value: 40 },
              { label: "O'simlikdagi miqdor: odatda 10–15%, kamdan-kam 25% gacha", from: 10, value: 25 },
            ],
          },
        ],
      },
      {
        title: "Sinflari",
        src: [4],
        blocks: [
          {
            t: "tree",
            title: "Tuzilishiga qarab 11 sinf (ba'zi misollar bilan)",
            root: "Alkaloidlar",
            groups: [
              { name: "Tropan", items: ["atropin, giossiamin, skopolamin", "belladonna, mingdevona, bangidevona"] },
              { name: "Piridin va piperidin", items: ["anabazin (Anabasis aphylla)"] },
              { name: "Pirrolizidin", items: ["platifillin (Senecio platyphylloides)"] },
              { name: "Izoxinolin", items: ["berberin (Berberis)", "glaussin (Glaucium)"] },
              { name: "Indol", items: ["rezerpin (Rauwolfia)", "vinka alkaloidlari"] },
              { name: "Purin", items: ["kofein (choy)"] },
              { name: "Steroid", items: ["solasodin (Solanum laciniatum)"] },
              { name: "Boshqalar", items: ["asiklik", "xinolin", "xinolizidin", "terpen"] },
            ],
          },
          { t: "note", kind: "eslab", text: "Alkaloidlar o'simlikda erkin asos, tuz yoki N-oksid shaklida bo'ladi." },
        ],
      },
      {
        title: "Aniqlash",
        src: [4],
        blocks: [
          {
            t: "flow",
            title: "Alkaloidlarni topish",
            steps: [
              { label: "Ajratma tayyorlash", sub: "2% sirka kislotali suvli ajratma." },
              { label: "Umumiy cho'ktiruvchi reaktivlar", sub: "Vagner, Mayer, Dragendorf va boshqalar cho'kma beradi." },
              { label: "Xususiy reaksiyalar", sub: "Masalan strixnin konsentrlangan H₂SO₄ va K₂Cr₂O₇ bilan qizil-binafsha rang beradi." },
              { label: "NTX", sub: "n-butanol, sirka kislota va suv (5:1:4), Dragendorf bilan ko'rsatiladi." },
            ],
          },
          { t: "react", title: "Umumiy reaksiya", left: ["alkaloid tuzi", "Dragendorf reaktivi"], right: ["rangli cho'kma"] },
        ],
      },
      {
        title: "Asosiy xom ashyolar",
        src: [4],
        blocks: [
          {
            t: "plants",
            title: "Tropan alkaloidli o'simliklar",
            items: [
              { uz: "Belladonna", latin: "Atropa belladonna", part: "Barg", use: "Giossiamin 0,7%, ildizda 1,3%. Oshqozon-ichak og'riqlarida, astmada." },
              { uz: "Mingdevona", latin: "Datura stramonium", part: "Barg", use: "Alkaloid 0,4% gacha (giossiamin va skopolamin)." },
              { uz: "Bangidevona", latin: "Hyoscyamus niger", part: "Barg", use: "Alkaloid kamida 0,05%." },
            ],
          },
          {
            t: "bars",
            title: "Belladonna bargi me'yorlari",
            unit: "%",
            items: [
              { label: "Namlik (ko'pi bilan)", value: 13 },
              { label: "Umumiy kul (ko'pi bilan)", value: 15 },
              { label: "Alkaloid (kamida)", value: 0.3 },
            ],
            note: "Raqamlar eski farmakopeya manbasidan. Amaldagi hujjat bilan solishtiring.",
          },
          { t: "note", kind: "ehtiyot", text: "Alkaloid saqlovchi o'simliklar zaharli. Faqat vrach belgilagan dozada ishlatiladi. Bolalarda ayniqsa xavfli." },
        ],
      },
    ],
    quiz: [
      { q: "Alkaloidlarni aniqlovchi umumiy reaktivlar qaysi?", options: ["Vagner, Mayer, Dragendorf", "Lyugol, Sudan III", "FeCl₃, jelatin", "KOH, HCl"], answer: 0, explain: "Bu reaktivlar ko'pchilik alkaloidlar bilan cho'kma beradi." },
      { q: "Morfinni kristall holda kim ajratgan?", options: ["Meysner", "Sertyurner", "Ibn Sino", "Dioskorid"], answer: 1, explain: "Sertyurner 1806 yilda ajratgan." },
      { q: "Belladonna bargida alkaloid kamida qancha bo'lishi kerak?", options: ["0,05%", "0,3%", "3%", "13%"], answer: 1, explain: "Manbada kamida 0,3% deb berilgan." },
    ],
  },

  {
    n: 20,
    title: "Tarkibida glikozidlar saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Glikozidning tuzilishi, gidrolizi, sinflari va xom ashyoni to'g'ri tayyorlash.",
    minutes: 8,
    sections: [
      {
        title: "Glikozid nima?",
        src: [],
        blocks: [
          { t: "p", text: "Glikozid ikki qismdan iborat: shakar qismi (glikon) va shakarsiz qismi (aglikon yoki genin). Dorivor ta'sirni asosan aglikon beradi, shakar esa eruvchanlik va so'rilishni yaxshilaydi." },
          {
            t: "react",
            title: "Glikozidning gidrolizi",
            left: ["glikozid", "H₂O"],
            via: "kislota yoki ferment",
            right: ["shakar (glikon)", "aglikon"],
            note: "Gidroliz o'simlikda ham, saqlash paytida ham sodir bo'lishi mumkin.",
          },
          {
            t: "compare",
            title: "Bog'lanish turiga qarab",
            a: { name: "O-glikozidlar (ko'pchilik)", points: ["shakar kislorod orqali bog'langan"] },
            b: { name: "S-glikozidlar (tioglikozidlar)", points: ["shakar oltingugurt orqali bog'langan", "tioglikozidaza bilan parchalanadi", "misol: xantal, sarimsoq, piyoz"] },
          },
        ],
      },
      {
        title: "Aglikon bo'yicha sinflar",
        src: [],
        blocks: [
          {
            t: "tree",
            title: "Glikozidlar sinflari va keyingi darslar",
            root: "Glikozidlar",
            groups: [
              { name: "Yurak glikozidlari", items: ["yurak qisqarishini kuchaytiradi", "25-dars"] },
              { name: "Saponinlar", items: ["ko'pik hosil qiladi", "29-dars"] },
              { name: "Fenolglikozidlar", items: ["arbutin: siydik yo'li antiseptigi", "32-dars"] },
              { name: "Kumarinlar", items: ["35-dars"] },
              { name: "Antratsen unumlari", items: ["surgi ta'sir", "38-dars"] },
              { name: "Flavonoidlar", items: ["41-dars"] },
              { name: "Monoterpen glikozidlar", items: ["achchiq moddalar", "23-dars"] },
            ],
          },
        ],
      },
      {
        title: "Tio- va sianoglikozidlar",
        src: [6],
        blocks: [
          { t: "react", title: "Xantalda: sinigrin", left: ["sinigrin"], via: "mirozinaza", right: ["glyukoza", "kaliy bisulfat", "allilizotiotsianat"], note: "Preparati: xantal qog'ozi (Sinapismata). Efir moyi juda zaharli." },
          { t: "react", title: "Achchiq bodomda: amigdalin", left: ["amigdalin"], via: "emulsin", right: ["2 glyukoza", "HCN", "benzaldegid"], note: "Achchiq bodom urug'ida taxminan 3% amigdalin bor." },
          { t: "note", kind: "ehtiyot", text: "5–10 ta achchiq bodom urug'i bolani zaharlashi mumkin, chunki sianid kislota hosil bo'ladi. Achchiq bodom suvida umumiy HCN 0,09–0,11% dan oshmasligi kerak." },
        ],
      },
      {
        title: "Xom ashyoni tayyorlash qoidasi",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Glikozidni saqlab qolish",
            steps: [
              { label: "To'g'ri muddatda yig'ish" },
              { label: "Tezda quritish", sub: "Ferment glikozidni parchalab ulgurmasin." },
              { label: "Namlikdan himoya qilish" },
              { label: "Muddati tugamasdan ishlatish" },
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Glikozidning dorivor ta'sirini asosan qaysi qism beradi?", options: ["Glikon", "Aglikon", "Suv", "Tuz"], answer: 1, explain: "Aglikon (genin) ta'sir qiladi." },
      { q: "Amigdalin gidrolizida nima hosil bo'ladi?", options: ["Faqat glyukoza", "2 glyukoza, HCN va benzaldegid", "Allilizotiotsianat", "Kraxmal"], answer: 1, explain: "Bu sianoglikozid; HCN zaharli." },
      { q: "Glikozid saqlovchi xom ashyo nega tez quritiladi?", options: ["Chiroyli bo'lishi uchun", "Ferment parchalab ulgurmasligi uchun", "Hid kuchayishi uchun", "Og'irligi oshishi uchun"], answer: 1, explain: "Namlik va ferment glikozidni parchalaydi." },
    ],
  },

  {
    n: 23,
    title: "Tarkibida monoterpen glikozidi saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Achchiq moddalar: ishtahani ochuvchi o'simliklar va ularning ta'sir mexanizmi.",
    minutes: 5,
    sections: [
      {
        title: "Achchiq moddalar",
        src: [],
        blocks: [
          { t: "p", text: "Monoterpen glikozidlarga iridoidlar kiradi. Ularning ko'pchiligi achchiq ta'mli, shuning uchun achchiq moddalar (amara) deyiladi." },
          {
            t: "plants",
            title: "Dasturdagi xom ashyolar",
            items: [
              { uz: "Qoqi o't", latin: "Taraxacum officinale", part: "Ildiz", use: "Ishtahani ochadi, hazmni yaxshilaydi, safro haydaydi." },
              { uz: "Uchbarg", latin: "Menyanthes trifoliata", part: "Barg", use: "Ishtaha ochuvchi achchiq dori." },
            ],
          },
        ],
      },
      {
        title: "Qanday ta'sir qiladi?",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Ishtaha ochish mexanizmi",
            steps: [
              { label: "Achchiq modda ta'm bilib olishga tegadi" },
              { label: "Refleks orqali so'lak va oshqozon shirasi ajraladi" },
              { label: "Ishtaha ortadi, hazm yaxshilanadi" },
            ],
          },
          { t: "note", kind: "ehtiyot", text: "Achchiq moddalar oshqozon shirasini ko'paytiradi. Oshqozon yarasi yoki kislotaligi yuqori gastritda ehtiyot bo'lish kerak." },
        ],
      },
      {
        title: "Qanday ishlatiladi?",
        src: [],
        blocks: [
          { t: "list", title: "Odatiy shakllari", items: ["qaynatma yoki damlama ovqatdan oldin", "quyuq ekstrakt", "ishtaha ochuvchi yig'malar tarkibida"] },
        ],
      },
    ],
    quiz: [
      { q: "Achchiq moddalar asosan qanday ta'sir qiladi?", options: ["Ishtahani ochadi", "Uyquni keltiradi", "Qonni suyultiradi", "Bosimni tushiradi"], answer: 0, explain: "Ta'm orqali so'lak va oshqozon shirasi ajraladi." },
      { q: "Qaysi o'simlik ildizi achchiq modda manbai?", options: ["Qoqi o't", "Zig'ir", "Kanakunjut", "Gazanda"], answer: 0, explain: "Taraxacum ildizi ishtaha ochuvchi." },
      { q: "Qaysi holatda achchiq moddalar ehtiyot bilan ishlatiladi?", options: ["Ishtaha pastligida", "Oshqozon yarasida", "Hazm sustligida", "Charchoqda"], answer: 1, explain: "Ular oshqozon shirasini ko'paytiradi." },
    ],
  },

  {
    n: 25,
    title: "Tarkibida kardiotonik ta'sirga ega bo'lgan yurak glikozidi saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Yurak glikozidlari qanday ta'sir qiladi, qaysi o'simliklarda bor va nega ehtiyot talab qiladi.",
    minutes: 8,
    sections: [
      {
        title: "Yurak glikozidlari",
        src: [],
        blocks: [
          { t: "p", text: "Yurak glikozidlarining aglikoni steroid tuzilishli. Ular yurak mushagining qisqarish kuchini oshiradi. Shu sabab kardiotonik ta'sirli deyiladi." },
          {
            t: "compare",
            title: "Ikki asosiy tur",
            a: { name: "Kardenolidlar", points: ["5 a'zoli to'yinmagan lakton halqa", "angishvonagul, marvaridgul, adonis"] },
            b: { name: "Bufadienolidlar", points: ["6 a'zoli lakton halqa", "ba'zi o'simliklar va qurbaqa zahari"] },
          },
        ],
      },
      {
        title: "Ta'sir mexanizmi",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Yurak mushagida nima sodir bo'ladi",
            steps: [
              { label: "Glikozid Na⁺/K⁺-ATFaza fermentini to'xtatadi" },
              { label: "Hujayra ichida natriy ko'payadi" },
              { label: "Natijada hujayra ichida kaltsiy ham ko'payadi" },
              { label: "Yurak qisqarishi kuchayadi", sub: "Ritm sekinlashadi." },
            ],
          },
        ],
      },
      {
        title: "Asosiy o'simliklar",
        src: [],
        blocks: [
          {
            t: "plants",
            title: "Dasturdagi xom ashyolar",
            items: [
              { uz: "Qizil angishvonagul", latin: "Digitalis purpurea", part: "Barg", use: "Yurak yetishmovchiligida." },
              { uz: "Yirik gulli angishvonagul", latin: "Digitalis grandiflora", part: "Barg", use: "Yurak glikozidlari manbai." },
              { uz: "Marvaridgul", latin: "Convallaria majalis", part: "Yer ustki qismi", use: "Yengil yurak yetishmovchiligi va nevrozlarda." },
              { uz: "Bahorgi adonis", latin: "Adonis vernalis", part: "Yer ustki qismi", use: "Yurak faoliyatini yaxshilaydi, tinchlantiradi." },
            ],
          },
        ],
      },
      {
        title: "Standartlash va xavfsizlik",
        src: [],
        blocks: [
          { t: "p", text: "Bu o'simliklarning faol modda miqdori o'zgarib turadi, shuning uchun ularning kuchi biologik usulda tekshiriladi. Namunaning ta'sir kuchi qurbaqa, mushuk yoki kabutarda o'lchanib, standart bilan taqqoslanadi." },
          { t: "note", kind: "ehtiyot", text: "Terapevtik doza va zaharli doza bir-biriga yaqin. Yurak glikozidlari organizmda to'planishi (kumulyatsiya) mumkin. Faqat vrach nazoratida ishlatiladi." },
          {
            t: "flow",
            title: "Xom ashyoni tayyorlash",
            steps: [
              { label: "Yig'ish", sub: "Yer ustki qismlar gullash davrida." },
              { label: "Tez quritish" },
              { label: "Biologik standartlash" },
              { label: "Quruq, himoyalangan joyda saqlash" },
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Yurak glikozidlari yurak mushagiga qanday ta'sir qiladi?", options: ["Qisqarish kuchini oshiradi", "Qisqarishni to'xtatadi", "Hech ta'sir qilmaydi", "Faqat tinchlantiradi"], answer: 0, explain: "Kardiotonik ta'sir: qisqarish kuchayadi." },
      { q: "Quyidagilardan qaysi biri yurak glikozidli o'simlik?", options: ["Marvaridgul", "Zig'ir", "Eman", "Gazanda"], answer: 0, explain: "Convallaria majalis kardenolidlar saqlaydi." },
      { q: "Yurak glikozidlarining kuchi qanday tekshiriladi?", options: ["Biologik standartlash bilan", "Faqat hidlab", "Rangiga qarab", "Tortib"], answer: 0, explain: "Ta'sir kuchi hayvonlarda o'lchanadi." },
    ],
  },
];
