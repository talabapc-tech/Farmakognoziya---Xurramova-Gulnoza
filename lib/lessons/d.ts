import type { Lesson } from "../lesson-types";

/** 44, 45, 48, 49, 51-mavzu darslari. */
export const lessonsD: Lesson[] = [
  {
    n: 44,
    title: "Tarkibida oshlovchi moddalar saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Tanidlar: qaysi o'simliklarda ko'p, qanday ta'sir qiladi va qanday aniqlanadi.",
    minutes: 8,
    sections: [
      {
        title: "Tanidlar nima?",
        src: [2],
        blocks: [
          { t: "p", text: "Tanidlar (oshlovchi moddalar) molekulyar massasi taxminan 500–3000 bo'lgan polifenollar. Kichikroq molekulalar oqsil bilan kuchsiz bog'lanadi, kattalari esa kollagenga kira olmaydi." },
          {
            t: "compare",
            title: "Tanidlarning ikki sinfi",
            a: { name: "Gidrolizlanuvchi", points: ["galloil- va ellagitaninlar", "gallat kislota va shakar efirlari", "kislota bilan parchalanadi"] },
            b: { name: "Kondensirlangan", points: ["katexin asosida tuzilgan", "kislotada parchalanmaydi, qizil cho'kma beradi"] },
          },
        ],
      },
      {
        title: "Tanin miqdori",
        src: [2],
        blocks: [
          {
            t: "bars",
            title: "Xom ashyodagi taxminiy tanin miqdori (eng yuqori chegara)",
            unit: "%",
            items: [
              { label: "Xitoy gallasi (Gallae chinensis)", from: 50, value: 80 },
              { label: "Turk gallasi (Gallae tursicae)", from: 50, value: 60 },
              { label: "Pista gallasi (Gallae pistaciae)", from: 30, value: 45 },
              { label: "Potentilla erecta ildizpoyasi", from: 15, value: 30 },
              { label: "Polygonum bistorta ildizpoyasi", from: 15, value: 25 },
              { label: "Eman po'stlog'i (Cortex Quercus)", from: 7, value: 20 },
              { label: "Chernika mevasi", value: 12 },
            ],
            note: "Foizlar partiyaga, yig'ish vaqti va joyiga qarab o'zgaradi.",
          },
        ],
      },
      {
        title: "Ta'siri va qo'llanishi",
        src: [2],
        blocks: [
          {
            t: "flow",
            title: "Tanidlar qanday ishlaydi",
            steps: [
              { label: "Shilliq qavat oqsillari bilan bog'lanadi" },
              { label: "Yuza qatlam zichlashadi", sub: "Qabul qiluvchi ta'sir." },
              { label: "Yallig'lanish va qon ketishi kamayadi", sub: "Antiseptik va qon to'xtatuvchi ta'sir." },
            ],
          },
          { t: "list", title: "Qayerda ishlatiladi", items: ["stomatit va gingivit", "kuyish va teri yaralari", "ich ketishida", "alkaloid va og'ir metall bilan zaharlanishda antidot sifatida"] },
        ],
      },
      {
        title: "Aniqlash",
        src: [2],
        blocks: [
          {
            t: "table",
            title: "Sifat va miqdoriy usullar",
            head: ["Usul", "Natija yoki mohiyati"],
            rows: [
              ["FeCl₃ bilan reaksiya", "Qora-yashil yoki qora-ko'k rang."],
              ["1% jelatin eritmasi", "Cho'kma hosil bo'ladi."],
              ["Alkaloid eritmasi", "Cho'kma hosil bo'ladi."],
              ["Permanganatometriya", "Miqdoriy usul (Levental–Kursanov), indigosulfokislota indikatori bilan."],
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Tanidlarning molekulyar massasi taxminan qancha?", options: ["50–100", "500–3000", "10 000 dan ko'p", "100 000 dan ko'p"], answer: 1, explain: "Taxminan 500–3000." },
      { q: "Tanidlarni FeCl₃ bilan aniqlaganda qanday rang chiqadi?", options: ["Qora-yashil yoki qora-ko'k", "Och pushti", "Rangsiz", "To'q qizil"], answer: 0, explain: "10% suvli ajratma FeCl₃ bilan shunday rang beradi." },
      { q: "Tanidlar qaysi ta'sirga ega?", options: ["Qabul qiluvchi", "Surgi", "Tinchlantiruvchi", "Isitma tushiruvchi"], answer: 0, explain: "Oqsillarni cho'ktirib, shilliq qavatni zichlashtiradi." },
    ],
  },

  {
    n: 45,
    title: "Oshlovchi birikmalarni o'rganish: to'planishiga ta'sir etuvchi omillar, fizik-kimyoviy xossalar, sinflar",
    lead: "Tanidlarning xossalari, ikki sinfni solishtirish va to'planishga ta'sir etuvchi omillar.",
    minutes: 6,
    sections: [
      {
        title: "Fizik-kimyoviy xossalar",
        src: [2],
        blocks: [
          {
            t: "table",
            title: "Tanidlarning umumiy xossalari",
            head: ["Xossa", "Izoh"],
            rows: [
              ["Eruvchanlik", "Suvda va spirtda eriydi, efirda va xloroformda erimaydi."],
              ["Oqsil bilan", "Jelatin va boshqa oqsillarni cho'ktiradi."],
              ["Temir tuzlari bilan", "Qora-yashil yoki qora-ko'k rang."],
              ["Ta'mi", "Taxir, og'izni tortishtiradi."],
              ["Havoda", "Oksidlanib qorayadi."],
            ],
          },
        ],
      },
      {
        title: "Ikki sinfni solishtirish",
        src: [2],
        blocks: [
          {
            t: "table",
            title: "Gidrolizlanuvchi va kondensirlangan tanidlar",
            head: ["Belgi", "Gidrolizlanuvchi", "Kondensirlangan"],
            rows: [
              ["Asosi", "Gallat kislota va shakar", "Katexin"],
              ["Kislota bilan", "Parchalanadi", "Qizil cho'kma (flobafen) beradi"],
              ["Temir tuzi bilan", "Qora-ko'k", "Qora-yashil"],
              ["Misol", "Gallalar", "Eman po'stlog'i, bistorta"],
            ],
          },
        ],
      },
      {
        title: "To'planishiga ta'sir etuvchi omillar",
        src: [],
        blocks: [
          {
            t: "tree",
            title: "Tanin miqdorini nima o'zgartiradi",
            root: "Tanin to'planishi",
            groups: [
              { name: "O'simlikka bog'liq", items: ["turi va a'zosi", "yoshi", "rivojlanish fazasi"] },
              { name: "Tashqi muhit", items: ["yorug'lik", "tuproq va namlik", "balandlik va iqlim"] },
              { name: "Tayyorlash", items: ["yig'ish vaqti", "quritish usuli", "saqlash muddati"] },
            ],
          },
          { t: "note", kind: "eslab", text: "Qimmatli xom ashyoni olish uchun tanin eng ko'p to'plangan a'zo va fazada yig'ish kerak. Bu har bir o'simlik uchun alohida aniqlanadi." },
        ],
      },
    ],
    quiz: [
      { q: "Tanidlar qaysi erituvchida erimaydi?", options: ["Suv", "Spirt", "Efir", "Glitserin"], answer: 2, explain: "Suvda va spirtda eriydi, efirda erimaydi." },
      { q: "Gidrolizlanuvchi tanidlar temir tuzi bilan qanday rang beradi?", options: ["Qora-ko'k", "Qizil", "Sariq", "Rangsiz"], answer: 0, explain: "Kondensirlanganlar esa qora-yashil rang beradi." },
      { q: "Qaysi omil tanin to'planishiga ta'sir qiladi?", options: ["Yorug'lik va iqlim", "Faqat narx", "Qadoq rangi", "Idish hajmi"], answer: 0, explain: "Muhit sharoitlari miqdorni o'zgartiradi." },
    ],
  },

  {
    n: 48,
    title: "Tarkibi kam o'rganilgan biologik faol modda saqlovchi va hayvonlardan olinadigan mahsulotlar",
    lead: "Maymunjon, levzeya, ortosifon va hayvon manbali dori xom ashyosi.",
    minutes: 6,
    sections: [
      {
        title: "Kam o'rganilgan o'simliklar",
        src: [6],
        blocks: [
          { t: "p", text: "Ba'zi o'simliklarning faol moddalari hali to'liq aniqlanmagan. Ular tarkibida bir necha guruh moddalar aralash bo'ladi." },
          {
            t: "plants",
            title: "Misollar",
            items: [
              { uz: "Maymunjon", latin: "Rubus idaeus", part: "Meva", use: "Organik kislotalar, C vitamini, antotsianlar. Terlatuvchi va sirop sifatida." },
              { uz: "Levzeya", latin: "Rhaponticum carthamoides", part: "Ildizpoya va ildiz", use: "Fitoekdizonlar saqlaydi: tonik. Ekdisten preparati olinadi." },
              { uz: "Ortosifon (buyrak choyi)", latin: "Orthosiphon stamineus", part: "Barg", use: "Damlama sifatida siydik haydovchi." },
            ],
          },
          { t: "note", kind: "eslab", text: "Levzeya ildizpoyasi avgust–sentabrda qazib olinadi va quyoshda quritiladi." },
        ],
      },
      {
        title: "Hayvondan olinadigan mahsulotlar",
        src: [],
        blocks: [
          {
            t: "tree",
            title: "Hayvon manbali dori xom ashyosi",
            root: "Hayvon mahsulotlari",
            groups: [
              { name: "Baliq moyi", items: ["A va D vitaminlari manbai"] },
              { name: "Zuluk", items: ["so'lagida girudin: qon ivishiga to'sqinlik qiladi"] },
              { name: "Asalari mahsulotlari", items: ["asal, asalari zahari, propolis", "49-darsda batafsil"] },
              { name: "Sut va sut mahsulotlari", items: ["xalq tabobatida ishlatiladi"] },
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Levzeyaning qaysi qismi dori xom ashyosi?", options: ["Ildizpoya va ildiz", "Gul", "Meva", "Barg"], answer: 0, explain: "Ildizpoya avgust–sentabrda yig'iladi." },
      { q: "Ortosifon (buyrak choyi) qanday ta'sir qiladi?", options: ["Siydik haydovchi", "Surgi", "Uyqu keltiruvchi", "Qon to'xtatuvchi"], answer: 0, explain: "Damlama holida siydik haydovchi." },
      { q: "Zuluk so'lagidagi qaysi modda qon ivishiga to'sqinlik qiladi?", options: ["Girudin", "Arbutin", "Mentol", "Atropin"], answer: 0, explain: "Girudin qon ivishini sustlashtiradi." },
    ],
  },

  {
    n: 49,
    title: "Asalari mahsulotlari: asal, asalari zahari, propolis va ona suti",
    lead: "Asalari beradigan dori xom ashyolari va ularning farqi.",
    minutes: 5,
    sections: [
      {
        title: "Asalari mahsulotlari",
        src: [],
        blocks: [
          {
            t: "table",
            title: "Asosiy mahsulotlar",
            head: ["Mahsulot", "Nima", "Ishlatilishi"],
            rows: [
              ["Asal", "Gul nektaridan asalari ishlab chiqargan, ko'proq glyukoza va fruktozadan iborat.", "Oziq va ichki-tashqi vosita sifatida."],
              ["Asalari zahari", "Asalarining nish bezi mahsuloti, melittin saqlaydi.", "Tashqi va maxsus preparatlar; allergiya xavfi bor."],
              ["Propolis", "Asalari yelimi: daraxt kurtaklaridan yig'ib, uyani yopishtirish uchun ishlatadi.", "Antiseptik va yallig'lanishga qarshi."],
              ["Ona suti", "Ishchi asalarilar ona asalari lichinkalari uchun ishlab chiqaradi.", "Tonik, vitaminlarga boy."],
              ["Mum", "Asalari uya hosil qilish uchun ishlab chiqaradi.", "Malham va plastir asosi."],
            ],
          },
          { t: "note", kind: "muhim", text: "Dastur matnida \"ona suti (propolis)\" birga yozilgan, lekin ular ikki xil mahsulot: propolis asalari yelimi, ona suti esa lichinkalar uchun oziq. Dasturni tahrir qilishda shuni tekshirish tavsiya etiladi." },
        ],
      },
      {
        title: "Ehtiyot choralari",
        src: [],
        blocks: [
          { t: "note", kind: "ehtiyot", text: "Asalari mahsulotlari kuchli allergen. Birinchi marta ishlatganda kichik miqdordan boshlanadi. Asalari zahari anafilaktik shokka sabab bo'lishi mumkin." },
          { t: "list", title: "Sifatni baholash", items: ["tabiiy hid va ta'm", "tiniq, bir xil quyuqlik", "begona qo'shimchalar yo'qligi", "namlik me'yorida"] },
        ],
      },
    ],
    quiz: [
      { q: "Propolis nima?", options: ["Asalari yelimi", "Gul changi", "Asalari zahari", "Mum"], answer: 0, explain: "Asalari uyani yopishtirish uchun ishlatadi." },
      { q: "Asalari zahari qaysi xavfni tug'dirishi mumkin?", options: ["Allergiya va shok", "Qabziyat", "Uyquchanlik", "Ishtaha yo'qolishi"], answer: 0, explain: "Kuchli allergen." },
      { q: "Asalning asosiy qismi nimadan iborat?", options: ["Glyukoza va fruktoza", "Kraxmal", "Oqsil", "Yog'"], answer: 0, explain: "Nektar fermentlar bilan oddiy shakarlarga aylanadi." },
    ],
  },

  {
    n: 51,
    title: "Turli morfologik guruhga kiradigan noma'lum dorivor mahsulotlarni aniqlash",
    lead: "Noma'lum xom ashyoni bosqichma-bosqich aniqlash sxemasi va xavfsizlik qoidalari.",
    minutes: 6,
    sections: [
      {
        title: "Aniqlash tartibi",
        src: [1, 5],
        blocks: [
          { t: "p", text: "Noma'lum mahsulotni aniqlashda eng oddiy belgidan murakkabiga o'tiladi. Har bosqich variantlarni kamaytiradi." },
          {
            t: "flow",
            title: "Aniqlovchi kalit bo'yicha ishlash",
            steps: [
              { label: "Mahsulot shaklini aniqlash", sub: "Butun, yirik bo'lakli, poroshok yoki briket choy." },
              { label: "A'zoni aniqlash", sub: "Barg, gul, o't, meva, urug', ildiz, po'stloq." },
              { label: "Tashqi belgilar", sub: "Rang, o'lcham, sirt, uzilgan joyi, hid." },
              { label: "Lupa va mikroskop", sub: "Tuklar, bezlar, kristallar, hujayra tuzilishi." },
              { label: "Mikrokimyoviy reaksiyalar" },
              { label: "Namuna yoki atlas bilan taqqoslash" },
            ],
          },
        ],
      },
      {
        title: "Mikroskopik belgilar",
        src: [4],
        blocks: [
          {
            t: "table",
            title: "Aniqlashda yordam beradigan belgilar",
            head: ["Belgi", "Nimani ko'rsatadi"],
            rows: [
              ["Tuklar (oddiy, bezli)", "O'simlik oilasi va turini farqlashga yordam beradi."],
              ["Kaltsiy oksalat kristallari", "Masalan belladonna bargida kristall qum bor."],
              ["Efir moyi bezlari", "Efir moyli o'simlikni bildiradi."],
              ["Tolalar va idishlar", "Ildiz va po'stloqni farqlaydi."],
              ["Kraxmal donachalari", "Ildiz va urug'larda shakli bilan farqlanadi."],
            ],
          },
        ],
      },
      {
        title: "Xavfsizlik",
        src: [],
        blocks: [
          { t: "note", kind: "ehtiyot", text: "Noma'lum mahsulotni tatib ko'rmang. Ko'p dorivor o'simliklar zaharli. Hidlash ham ehtiyotkorlik bilan, namunani burunga yaqinlashtirmasdan qo'l yelpig'ichi bilan bajariladi." },
          { t: "list", title: "Amaliy mashg'ulotda", items: ["har bir bosqichni yozib boring", "natijani namuna bilan taqqoslang", "xulosani normativ hujjatga asoslang", "ish joyini tozalab, qo'lni yuving"] },
        ],
      },
    ],
    quiz: [
      { q: "Noma'lum mahsulotni aniqlashni nimadan boshlash kerak?", options: ["Shakli va tashqi belgilaridan", "Tatib ko'rishdan", "Kimyoviy tahlildan", "Narxidan"], answer: 0, explain: "Oddiy belgilar variantlarni tez kamaytiradi." },
      { q: "Belladonna bargida qaysi mikroskopik belgi bor?", options: ["Kaltsiy oksalat kristall qumi", "Kraxmal", "Efir moyi bezlari", "Shilliq"], answer: 0, explain: "Manbada kristall qum ko'rsatilgan." },
      { q: "Noma'lum mahsulotni tatib ko'rish mumkinmi?", options: ["Ha", "Yo'q, zaharli bo'lishi mumkin", "Faqat kattalar", "Faqat bir marta"], answer: 1, explain: "Ko'plab dorivor o'simliklar zaharli." },
    ],
  },
];
