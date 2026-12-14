import type { Lesson } from "../lesson-types";

/** 1, 2, 5, 8, 11-mavzu darslari. src bo'sh bo'lgan qismlar umumiy farmakognoziya bilimi asosida yozilgan. */
export const lessonsA: Lesson[] = [
  {
    n: 1,
    title: "Farmakognoziya va botanika asoslari haqida tushuncha",
    lead: "Fan nimani o'rganadi, qanday paydo bo'lgan, dori xom ashyosi qayerdan olinadi va qachon yig'iladi.",
    minutes: 8,
    sections: [
      {
        title: "Farmakognoziya nima?",
        src: [1],
        blocks: [
          { t: "p", text: "Farmakognoziya dorivor o'simliklar va hayvonlardan olinadigan dori xom ashyosini o'rganadigan fan. Nomi yunoncha pharmakon (dori) va gnosis (bilim) so'zlaridan olingan." },
          {
            t: "tree",
            title: "Fanning to'rt asosiy vazifasi",
            root: "Farmakognoziya",
            groups: [
              { name: "Xom ashyo bazasi", items: ["yovvoyi o'simliklar zaxirasi", "plantatsiyada o'stirish", "boshqa joydan keltirib ekish"] },
              { name: "Tayyorlash", items: ["to'g'ri a'zoni yig'ish", "quritish", "standart holatga keltirish"] },
              { name: "Tahlil", items: ["tashqi ko'rinish (makroskopik)", "mikroskopik", "kimyoviy sifat reaksiyalari"] },
              { name: "Qo'llash", items: ["dorivor xom ashyo va yig'malar", "tozalangan moddalar", "tibbiyotda ishlatilishi"] },
            ],
          },
          { t: "note", kind: "muhim", text: "Fan XIX asrda alohida fan bo'lib shakllangan. Manbada tibbiyotda ishlatiladigan dorilarning taxminan 40 foizi o'simliklardan olinishi aytilgan (eski ko'rsatkich)." },
        ],
      },
      {
        title: "Fan tarixi",
        src: [1, 7],
        blocks: [
          {
            t: "time",
            title: "Muhim bosqichlar",
            items: [
              { when: "I asr", what: "Dioskorid \"Materia medica\" asarini yozgan. U asrlar davomida dorishunoslikning asosiy qo'llanmasi bo'lgan." },
              { when: "XI asr", what: "Beruniy \"Saydana\" asarini yozgan. Manbalarda u farmakognoziyaning dastlabki bosqichi sifatida ko'rsatiladi." },
              { when: "XI asr", what: "Ibn Sino \"Al-Qonun fit-tib\" asarida ko'plab dorivor o'simliklarni tavsiflagan." },
              { when: "XIX asr", what: "Farmakognoziya alohida fan bo'lib shakllandi." },
              { when: "XX asr", what: "O'zbekistonda S.Yu. Yunusov va O.S. Sodiqov kabi olimlar o'simlik moddalarini o'rgandi." },
            ],
          },
        ],
      },
      {
        title: "Xom ashyo qayerdan olinadi?",
        src: [1],
        blocks: [
          {
            t: "tree",
            title: "Xom ashyo bazasi",
            root: "Dorivor xom ashyo manbalari",
            groups: [
              { name: "Yovvoyi o'simliklar", items: ["keng tarqalgan", "kam tarqalgan, lekin joyida ko'p", "kam uchraydigan", "endemik (faqat bir hududda)"] },
              { name: "Ekiladigan o'simliklar", items: ["maxsus maydonlarda o'stiriladi", "sifati barqaror bo'ladi"] },
              { name: "Introduksiya", items: ["boshqa hududdan keltirilib ekiladi"] },
            ],
          },
          {
            t: "bars",
            title: "Yovvoyi zaxiradan yig'ib olish ulushi",
            unit: "%",
            items: [
              { label: "Yer ustki a'zolar (taxminan 1/3)", value: 33 },
              { label: "Yer osti a'zolar (1/10–1/8)", from: 10, value: 12.5 },
            ],
            note: "Qolgan zaxira o'simlik tiklanishi uchun qoldiriladi. Umuman, 10–30 foiz o'simlik urug'lanishi va qayta o'sishi uchun tegilmaydi.",
          },
        ],
      },
      {
        title: "Qaysi a'zo qachon yig'iladi?",
        src: [1, 7],
        blocks: [
          {
            t: "cal",
            title: "A'zo bo'yicha yig'ish taqvimi (taxminiy)",
            rows: [
              { label: "Kurtak", ranges: [[2, 3]] },
              { label: "Po'stloq", ranges: [[3, 4]] },
              { label: "Barg", ranges: [[4, 7]] },
              { label: "Gul va o't", ranges: [[5, 8]] },
              { label: "Meva va urug'", ranges: [[7, 10]] },
              { label: "Ildiz va ildizpoya", ranges: [[3, 4], [9, 11]] },
            ],
            note: "Oylar taxminiy: o'simlik va hududga qarab o'zgaradi. Asosiy qoida: yer ustki qismlar gullash davrida, meva to'liq pishganda, ildiz vegetatsiya oxirida yoki erta bahorda yig'iladi.",
          },
          {
            t: "compare",
            title: "Qayerda quritiladi?",
            a: { name: "Soyada, shamollatiladigan joyda", points: ["gul", "barg", "o't", "kurtak"] },
            b: { name: "Ochiq quyoshda", points: ["meva va urug'", "po'stloq", "ildiz, ildizpoya", "tuganak va piyoz"] },
          },
          { t: "note", kind: "eslab", text: "Yer ustki qismlar shudring qurigandan keyin kesiladi. Yer osti a'zolari yuvilgani uchun ularni istalgan paytda yig'ish mumkin." },
        ],
      },
      {
        title: "Xom ashyo nomlari va tavsif sxemasi",
        src: [1],
        blocks: [
          {
            t: "table",
            title: "Xom ashyo nomi: a'zo + o'simlik nomi (lotincha)",
            head: ["A'zo", "Lotincha", "Misol"],
            rows: [
              ["Barg", "Folium", "Folium Menthae: yalpiz bargi"],
              ["Gul", "Flos (Flores)", "Flores Chamomillae: moychechak guli"],
              ["O't", "Herba", "Herba Equiseti: dala qirqbo'g'imi o'ti"],
              ["Meva", "Fructus", "Fructus Rubi idaei: maymunjon mevasi"],
              ["Urug'", "Semen", "Semen Lini: zig'ir urug'i"],
              ["Po'stloq", "Cortex", "Cortex Quercus: eman po'stlog'i"],
              ["Ildiz", "Radix", "Radix Althaeae: Althaea ildizi"],
              ["Kurtak", "Gemma", "Gemma Betulae: qayin kurtagi"],
            ],
          },
          {
            t: "flow",
            title: "O'simlikni tavsiflash sxemasi (8 band)",
            steps: [
              { label: "Nomi va oilasi" },
              { label: "O'simlik tavsifi" },
              { label: "Tarqalishi" },
              { label: "Yig'ish" },
              { label: "Mahsulot tavsifi" },
              { label: "Mikroskopiya va mikrokimyo" },
              { label: "Kimyoviy tarkibi" },
              { label: "Tibbiyotda qo'llanishi" },
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Farmakognoziya so'zi qaysi yunoncha so'zlardan olingan?", options: ["pharmakon va gnosis", "phyton va therapia", "botane va logos", "aroma va gnosis"], answer: 0, explain: "Pharmakon — dori, gnosis — bilim." },
      { q: "Ildiz va ildizpoya asosan qachon yig'iladi?", options: ["Gullash boshida", "Vegetatsiya oxirida yoki erta bahorda", "Faqat yozning o'rtasida", "Kurtak yorilganda"], answer: 1, explain: "Yer osti a'zolarida faol moddalar vegetatsiya oxirida ko'p bo'ladi." },
      { q: "Qaysi xom ashyo soyada quritiladi?", options: ["Ildiz", "Po'stloq", "Gul va barg", "Urug'"], answer: 2, explain: "Gul, barg, o't va kurtak soyada, shamollatiladigan joyda quritiladi." },
    ],
  },

  {
    n: 2,
    title: "Dorivor o'simlik mahsulotlarini tahlil qilish, tahlil turlari",
    lead: "Xom ashyo chinligi, tozaligi va sifati qanday tekshiriladi.",
    minutes: 6,
    sections: [
      {
        title: "Nima uchun tahlil qilinadi?",
        src: [1],
        blocks: [
          { t: "p", text: "Tahlil uchta savolga javob beradi: mahsulot aynan shu o'simlikdanmi (chinlik), unda begona aralashma yo'qmi (tozalik) va faol moddasi yetarlimi (sifat)." },
          {
            t: "tree",
            title: "Tahlil turlari",
            root: "Dorivor xom ashyo tahlili",
            groups: [
              { name: "Makroskopik", items: ["ko'z va lupa bilan", "shakl, o'lcham, rang, hid"] },
              { name: "Mikroskopik", items: ["hujayra tuzilishi", "tuklar, kristallar", "efir moyi bezlari"] },
              { name: "Kimyoviy", items: ["sifat reaksiyalari", "miqdoriy aniqlash", "mikrokimyo"] },
              { name: "Raqamli ko'rsatkichlar", items: ["namlik", "kul", "aralashmalar"] },
            ],
          },
        ],
      },
      {
        title: "Tahlil bosqichlari",
        src: [5],
        blocks: [
          {
            t: "flow",
            title: "Namunadan xulosagacha",
            steps: [
              { label: "O'rtacha namuna olish", sub: "Yig'ma uchun analitik namuna 10 g." },
              { label: "Ko'z va lupa bilan ko'rish", sub: "Qismlar ajratiladi." },
              { label: "Mikroskopda ko'rish", sub: "Mayda mahsulotdan 25–30 ta bir xil bo'lak tayyorlanadi." },
              { label: "Sifat reaksiyalari" },
              { label: "Raqamli ko'rsatkichlarni aniqlash" },
              { label: "Normativ hujjat bilan taqqoslash va xulosa" },
            ],
          },
        ],
      },
      {
        title: "Raqamli ko'rsatkichlar",
        src: [5, 4],
        blocks: [
          {
            t: "table",
            title: "Nimani ko'rsatadi?",
            head: ["Ko'rsatkich", "Ma'nosi"],
            rows: [
              ["Namlik", "Xom ashyoda suv miqdori. Ko'p bo'lsa mahsulot mog'orlaydi va buziladi."],
              ["Umumiy kul", "Yoqilgandan keyin qolgan mineral qoldiq."],
              ["HCl da erimaydigan kul", "Qum va tuproq aralashmasini ko'rsatadi."],
              ["Maydalik darajasi", "Elakdan o'tishi bo'yicha aniqlanadi."],
              ["Organik va mineral aralashma", "Begona o'simlik qismlari, tuproq, tosh."],
              ["Faol modda miqdori", "Masalan, alkaloid yoki efir moyi foizi."],
            ],
          },
          {
            t: "bars",
            title: "Me'yor namunasi: eng ko'p ruxsat etilgan qiymatlar",
            unit: "%",
            items: [
              { label: "Belladonna bargi: namlik", value: 13 },
              { label: "Belladonna bargi: umumiy kul", value: 15 },
              { label: "Bangidevona bargi: namlik", value: 14 },
              { label: "Bangidevona bargi: umumiy kul", value: 20 },
            ],
            note: "Alkaloid miqdori esa eng kamida talab qilinadi: belladonnada 0,3%, bangidevonada 0,05%. Raqamlar eski farmakopeya manbasidan, amaldagi hujjat bilan solishtiring.",
          },
          { t: "note", kind: "eslab", text: "Xulosa har doim normativ-texnik hujjat (farmakopeya maqolasi, standart) bilan taqqoslab chiqariladi." },
        ],
      },
    ],
    quiz: [
      { q: "Qaysi ko'rsatkich qum va tuproq aralashmasini ko'rsatadi?", options: ["Namlik", "HCl da erimaydigan kul", "Maydalik", "Faol modda"], answer: 1, explain: "Kislotada erimaydigan kul mineral aralashmani bildiradi." },
      { q: "Yig'ma uchun analitik namuna qancha olinadi?", options: ["1 g", "10 g", "100 g", "1 kg"], answer: 1, explain: "Manbada 10 g deb ko'rsatilgan." },
      { q: "Xulosa nima bilan taqqoslab chiqariladi?", options: ["Ko'rinishi bilan", "Normativ-texnik hujjat bilan", "Narxi bilan", "Qadoqi bilan"], answer: 1, explain: "Natija farmakopeya maqolasi yoki standart talabiga solishtiriladi." },
    ],
  },

  {
    n: 5,
    title: "Tarkibida polisaxaridlar to'plovchi dorivor o'simliklar va mahsulotlar",
    lead: "Kraxmal, inulin, pektin va shilliq moddalar: ular qayerda uchraydi va qanday aniqlanadi.",
    minutes: 8,
    sections: [
      {
        title: "Polisaxaridlar tasnifi",
        src: [3],
        blocks: [
          { t: "p", text: "Polisaxaridlar monosaxarid qoldiqlaridan tuzilgan yirik molekulalar. Ular o'simlikda zaxira oziq, tayanch va himoya vazifasini bajaradi." },
          {
            t: "tree",
            title: "Polisaxaridlar sinflari",
            root: "Polisaxaridlar",
            groups: [
              { name: "Oligosaxaridlar", items: ["kristall holda", "shakarga o'xshash"] },
              { name: "Gomoglikanlar", items: ["kraxmal", "glikogen", "dekstrin", "kletchatka", "inulin"] },
              { name: "Geteroglikanlar", items: ["shilliq moddalar", "yelimlar"] },
              { name: "Pektinlar", items: ["galakturon kislota birliklaridan tuzilgan"] },
            ],
          },
        ],
      },
      {
        title: "Kraxmal va inulin",
        src: [3],
        blocks: [
          {
            t: "table",
            title: "Kraxmal manbalari",
            head: ["Xom ashyo", "Lotincha", "Manba o'simlik"],
            rows: [
              ["Kartoshka kraxmali", "Amylum Solani", "kartoshka"],
              ["Bug'doy kraxmali", "Amylum Tritici", "bug'doy"],
              ["Makkajo'xori kraxmali", "Amylum Maydis", "makkajo'xori"],
              ["Guruch kraxmali", "Amylum Oryzae", "guruch"],
            ],
          },
          { t: "react", title: "Kraxmalni aniqlash", left: ["kraxmal", "yod eritmasi"], right: ["ko'k rang"], note: "Mikroskopda 3% KOH bilan: amilopektin binafsha, amiloza ko'k rang beradi." },
          { t: "p", text: "Inulin 34–35 ta fruktofuranoza birligidan tuzilgan. U Asteraceae oilasi o'simliklari ildizlarida to'planadi, masalan sikoriy va qoqi o'tda." },
        ],
      },
      {
        title: "Shilliq moddalar",
        src: [3],
        blocks: [
          {
            t: "plants",
            title: "Shilliq saqlovchi xom ashyolar",
            items: [
              { uz: "Zig'ir urug'i", latin: "Semen Lini", part: "Urug'", use: "Shilliq 5–12%. Suvda 1:30 nisbatda bo'kadi." },
              { uz: "Katta zubturum bargi", latin: "Folia Plantaginis majoris", part: "Barg", use: "Shilliq va aukubin saqlaydi." },
              { uz: "Gulxayri ildizi", latin: "Radices Althaeae", part: "Ildiz", use: "Taxminan 35% shilliq va 37% kraxmal." },
              { uz: "Dengiz karami", latin: "Laminaria", part: "Suv o'ti", use: "Laminarin, alginat kislota va yod manbai." },
            ],
          },
          {
            t: "bars",
            title: "Zig'ir urug'i tarkibi",
            unit: "%",
            items: [
              { label: "Shilliq moddalar", from: 5, value: 12 },
              { label: "Quriydigan moy", from: 30, value: 48 },
            ],
          },
          {
            t: "bars",
            title: "Laminariya tarkibi",
            unit: "%",
            items: [
              { label: "Laminarin (30% gacha)", value: 30 },
              { label: "Alginat kislota", value: 25 },
              { label: "Mannit", value: 21 },
              { label: "Yod", from: 2.7, value: 3 },
            ],
          },
          { t: "note", kind: "muhim", text: "Gulxayri ildizidan damlama sovuq suvda tayyorlanadi: issiq suv kraxmalni ko'p chiqaradi va shilliq sifati yomonlashadi." },
        ],
      },
      {
        title: "Shilliq moddalarni aniqlash",
        src: [3],
        blocks: [
          {
            t: "flow",
            title: "Sifat reaksiyalari",
            steps: [
              { label: "Preparat tayyorlash", sub: "Kesma yoki poroshok." },
              { label: "Bo'yoq tomizish", sub: "Qora tush, metilen ko'ki yoki CuSO₄ va NaOH." },
              { label: "Mikroskopda ko'rish", sub: "Shilliq hujayralari boshqacha bo'yaladi." },
            ],
          },
          {
            t: "table",
            title: "Shilliq turlari",
            head: ["Tur", "Xossasi"],
            rows: [
              ["Arabin", "Suvda eriydi"],
              ["Bassorin", "Suvda bo'kadi"],
              ["Serazin", "Suvda erimaydi"],
            ],
          },
          { t: "p", text: "Miqdoriy aniqlash uchun yopishqoqlik o'lchanadi yoki shilliq spirt bilan cho'ktirilib, 60–80 °C da quritilgach tortiladi." },
        ],
      },
    ],
    quiz: [
      { q: "Kraxmalga yod eritmasi qanday rang beradi?", options: ["Qizil", "Sariq", "Ko'k", "Yashil"], answer: 2, explain: "Kraxmal yod bilan ko'k rang beradi." },
      { q: "Zig'ir urug'ida shilliq moddalar qancha bo'ladi?", options: ["5–12%", "30–48%", "60–70%", "1% dan kam"], answer: 0, explain: "Shilliq 5–12%, quriydigan moy esa 30–48%." },
      { q: "Inulin qaysi oila ildizlarida to'planadi?", options: ["Rosaceae", "Asteraceae", "Poaceae", "Fabaceae"], answer: 1, explain: "Inulin Asteraceae oilasida, masalan sikoriy va qoqi o'tda bo'ladi." },
    ],
  },

  {
    n: 8,
    title: "Tarkibida vitamin bo'lgan dorivor o'simliklar va mahsulotlar",
    lead: "Vitamin guruhlari, vitaminli o'simliklar va ularni buzmasdan quritish.",
    minutes: 7,
    sections: [
      {
        title: "Vitaminlar guruhlari",
        src: [],
        blocks: [
          { t: "p", text: "Vitaminlar organizmga oz miqdorda kerak bo'ladigan, lekin o'zi hosil qila olmaydigan moddalar. Ular erish xossasiga ko'ra ikki guruhga bo'linadi." },
          {
            t: "compare",
            title: "Vitaminlarning ikki guruhi",
            a: { name: "Suvda eriydigan", points: ["C vitamini", "B guruhi", "P vitamini (flavonoidlar)"] },
            b: { name: "Yog'da eriydigan", points: ["A vitamini (karotin dan)", "D vitamini", "E vitamini", "K vitamini"] },
          },
          {
            t: "table",
            title: "Vazifasi",
            head: ["Vitamin", "Vazifasi"],
            rows: [
              ["C", "Biriktiruvchi to'qima va immunitet uchun kerak. Yetishmasa singa (tsinga) bo'ladi."],
              ["A (karotin)", "Ko'rish, teri va shilliq qavat uchun."],
              ["K", "Qon ivishida ishtirok etadi."],
              ["P", "Kapillyar devorlarini mustahkamlaydi."],
              ["E", "Antioksidant."],
            ],
          },
        ],
      },
      {
        title: "Vitaminli o'simliklar",
        src: [6],
        blocks: [
          {
            t: "plants",
            title: "Asosiy xom ashyolar",
            items: [
              { uz: "Na'matak", latin: "Rosa (Fructus Rosae)", part: "Meva", use: "C vitamini, karotin va P guruhi vitaminlari." },
              { uz: "Qoraqat", latin: "Ribes nigrum", part: "Meva", use: "C vitamini." },
              { uz: "Chakanda", latin: "Hippophae rhamnoides", part: "Meva", use: "Karotin, C va E vitamini." },
              { uz: "Gazanda", latin: "Urtica dioica", part: "Barg", use: "K vitamini, C vitamini va karotin." },
              { uz: "Jag'-jag'", latin: "Capsella bursa-pastoris", part: "O't", use: "K vitamini (qon to'xtatuvchi)." },
              { uz: "Maymunjon", latin: "Fructus Rubi idaei", part: "Meva", use: "Organik kislotalar 22% gacha, C vitamini 45 mg% gacha (manba)." },
            ],
          },
          { t: "note", kind: "eslab", text: "Gazanda va makkajo'xori ustunchalari K vitamini saqlagani uchun qon to'xtatuvchi sifatida ishlatiladi." },
        ],
      },
      {
        title: "Quritish va saqlash",
        src: [6],
        blocks: [
          {
            t: "flow",
            title: "Vitaminli mevani tayyorlash (maymunjon misolida)",
            steps: [
              { label: "Qo'l bilan terish" },
              { label: "Yupqa qatlamda yoyish", sub: "Qatlam qalinligi 2,5–3,5 sm." },
              { label: "Quritish", sub: "50–60 °C da. Qorayganlari ajratib olinadi." },
              { label: "Quruq joyda saqlash" },
            ],
          },
          { t: "note", kind: "ehtiyot", text: "Vitaminlar issiqlik, yorug'lik va havo ta'sirida tez buziladi. Shuning uchun xom ashyo tez va yumshoq haroratda quritiladi." },
        ],
      },
    ],
    quiz: [
      { q: "Qaysi vitamin yog'da eriydi?", options: ["C vitamini", "B guruhi", "K vitamini", "Hech biri"], answer: 2, explain: "A, D, E va K vitaminlari yog'da eriydi." },
      { q: "Gazanda bargi asosan qaysi vitamini bilan qimmatli?", options: ["D", "K", "B12", "PP"], answer: 1, explain: "K vitamini qon to'xtatuvchi ta'sir beradi." },
      { q: "Maymunjon mevasi qaysi haroratda quritiladi?", options: ["20–25 °C", "50–60 °C", "100–120 °C", "Quritilmaydi"], answer: 1, explain: "Manbada 50–60 °C da yupqa qatlamda quritish ko'rsatilgan." },
    ],
  },

  {
    n: 11,
    title: "Tarkibida lipidlar bo'lgan dorivor o'simlik va mahsulotlar",
    lead: "Yog'lar va moylar, ularning turlari, olinishi va ishlatilishi.",
    minutes: 7,
    sections: [
      {
        title: "Lipidlar nima?",
        src: [],
        blocks: [
          {
            t: "tree",
            title: "Lipidlar tasnifi",
            root: "Lipidlar",
            groups: [
              { name: "Oddiy lipidlar", items: ["yog'lar va moylar (triglitseridlar)", "mumlar"] },
              { name: "Murakkab lipidlar", items: ["fosfolipidlar (masalan lesitin)", "glikolipidlar"] },
            ],
          },
          { t: "react", title: "Yog'ning gidrolizi", left: ["triglitserid", "3 H₂O"], via: "ferment yoki ishqor", right: ["glitserin", "3 yog' kislota"], note: "Ishqor bilan gidrolizlanganda yog' kislotalar tuzlari hosil bo'ladi: bu sovunlanish." },
        ],
      },
      {
        title: "Moylar turlari",
        src: [3],
        blocks: [
          {
            t: "table",
            title: "Havoda quruyishiga qarab",
            head: ["Guruh", "Misol", "Xossasi"],
            rows: [
              ["Quriydigan", "Zig'ir moyi (urug'da 30–48%)", "To'yinmagan kislotalar ko'p, yupqa qatlamda qotadi."],
              ["Yarim quriydigan", "Kungaboqar, paxta moyi", "Sekin quriydi."],
              ["Qurimaydigan", "Kanakunjut, bodom, shaftoli moyi", "Suyuq holicha qoladi."],
            ],
          },
        ],
      },
      {
        title: "Dorivor moylar",
        src: [],
        blocks: [
          {
            t: "table",
            title: "Qaysi moy nima uchun ishlatiladi",
            head: ["Moy", "Lotincha", "Ishlatilishi"],
            rows: [
              ["Kanakunjut moyi", "Oleum Ricini", "Surgi dori sifatida."],
              ["Bodom moyi", "Oleum Amygdalarum", "Yumshatuvchi, erituvchi."],
              ["Shaftoli moyi", "Oleum Persicorum", "Inyeksiya uchun erituvchi."],
              ["Kungaboqar moyi", "Oleum Helianthi", "Erituvchi, ovqatda."],
              ["Zig'ir moyi", "Oleum Lini", "Kuyishda tashqi vosita."],
              ["Paxta moyi", "Oleum Gossypii", "Erituvchi va malham asosi."],
            ],
          },
          {
            t: "compare",
            title: "Hayvon manbali yog'simon mahsulotlar",
            a: { name: "Baliq moyi", points: ["A va D vitaminlari manbai", "baliq jigaridan olinadi"] },
            b: { name: "Lanolin", points: ["qo'y juni yog'i", "malham asosi sifatida"] },
          },
          { t: "note", kind: "ehtiyot", text: "Kanakunjut urug'ida ritsin degan zaharli oqsil bor. Urug'ni iste'mol qilish xavfli. Dori sifatida faqat tozalangan moy ishlatiladi." },
        ],
      },
      {
        title: "Olish va aniqlash",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Moy olish usullari",
            steps: [
              { label: "Urug'ni tozalash va maydalash" },
              { label: "Sovuq yoki issiq presslash", sub: "Sovuq presslangan moy sifatliroq bo'ladi." },
              { label: "Qoldiqdan ekstraksiya", sub: "Erituvchi bilan qolgan moy olinadi." },
              { label: "Tozalash va filtrlash" },
            ],
          },
          { t: "p", text: "Amaliyotda yog'lar Sudan III reaktivi bilan aniqlanadi: u moyni to'q sariq-qizil rangga bo'yaydi." },
        ],
      },
    ],
    quiz: [
      { q: "Quriydigan moyga qaysi biri misol?", options: ["Kanakunjut moyi", "Bodom moyi", "Zig'ir moyi", "Lanolin"], answer: 2, explain: "Zig'ir moyi to'yinmagan kislotalarga boy va qotib qoladi." },
      { q: "Kanakunjut moyi qanday dori sifatida ishlatiladi?", options: ["Surgi", "Qon to'xtatuvchi", "Yurak dorisi", "Qusdiruvchi"], answer: 0, explain: "Oleum Ricini surgi vositasi." },
      { q: "Yog'larni aniqlash uchun qaysi reaktiv ishlatiladi?", options: ["Lyugol", "Sudan III", "FeCl₃", "Dragendorf"], answer: 1, explain: "Sudan III moyni to'q sariq-qizil rangga bo'yaydi." },
    ],
  },
];
