// Ma'lumotlar: "Farmakognoziya va botanika asoslari" ishchi o'quv dasturi va o'qilgan manbalar asosida.

export type TopicType = "N" | "A";
export type Semester = 3 | 4;
export type CardId = "tarix" | "yig" | "tahlil" | "poli" | "tan" | "alk" | "tio" | "kam";
export type SourceStatus = "full" | "part" | "cat";

export interface Group { id: string; title: string; card: CardId }
export interface Topic {
  n: number; group: string; type: TopicType; hours: number; self: number; sem: Semester; title: string; task: string;
}
export interface Fact { text: string; src: number[] }
export interface Card { id: CardId; title: string; facts: Fact[]; note: string }
export interface Question { q: string; options: string[]; answer: number; explain: string }
export interface Grade { mark: string; text: string }
export interface Source { id: number; url: string; title: string; where: string; status: SourceStatus; note: string }
export interface Term { latin: string; uz: string }

export const TOTAL_TOPICS = 52;

export const groups: Group[] = [
  {
    "id": "kirish",
    "title": "Kirish va tahlil asoslari",
    "card": "tahlil"
  },
  {
    "id": "poli",
    "title": "Polisaxaridlar",
    "card": "poli"
  },
  {
    "id": "vit",
    "title": "Vitaminli o'simliklar",
    "card": "kam"
  },
  {
    "id": "lip",
    "title": "Lipidlar",
    "card": "kam"
  },
  {
    "id": "terp",
    "title": "Terpenoidlar",
    "card": "tahlil"
  },
  {
    "id": "alk",
    "title": "Alkaloidlar",
    "card": "alk"
  },
  {
    "id": "glik",
    "title": "Glikozidlar",
    "card": "tio"
  },
  {
    "id": "mono",
    "title": "Monoterpen glikozidlar",
    "card": "tio"
  },
  {
    "id": "yur",
    "title": "Yurak glikozidlari",
    "card": "tio"
  },
  {
    "id": "sap",
    "title": "Saponinlar",
    "card": "tio"
  },
  {
    "id": "fen",
    "title": "Fenolglikozidlar",
    "card": "tan"
  },
  {
    "id": "kum",
    "title": "Kumarinlar",
    "card": "tahlil"
  },
  {
    "id": "ant",
    "title": "Antratsen unumlari",
    "card": "tahlil"
  },
  {
    "id": "fla",
    "title": "Flavonoidlar",
    "card": "tahlil"
  },
  {
    "id": "osh",
    "title": "Oshlovchi moddalar",
    "card": "tan"
  },
  {
    "id": "kam",
    "title": "Kam o'rganilgan moddalar va hayvon mahsulotlari",
    "card": "kam"
  },
  {
    "id": "anq",
    "title": "Noma'lum mahsulotlarni aniqlash",
    "card": "tahlil"
  }
];

export const topics: Topic[] = [
  {
    "n": 1,
    "group": "kirish",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 3,
    "title": "Farmakognoziya va botanika asoslari haqida tushuncha",
    "task": "Referat, boshqotirma, test savollari, yig'ma albom tayyorlash"
  },
  {
    "n": 2,
    "group": "kirish",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 3,
    "title": "Dorivor o'simlik mahsulotlarini tahlil qilish, tahlil turlari",
    "task": "Mavzuga oid amaliy ko'nikmalarni o'zlashtirish va takomillashtirish"
  },
  {
    "n": 3,
    "group": "kirish",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Dorivor o'simlik mahsulotlaridan o'rtacha namuna olish usuli va mahsulotlarni qabul qilish qoidasi",
    "task": ""
  },
  {
    "n": 4,
    "group": "kirish",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Dorivor o'simliklarni joylashtirish, markirovkalash, saqlash. Ombor zararkunandalari va ularga qarshi kurash choralari",
    "task": ""
  },
  {
    "n": 5,
    "group": "poli",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 3,
    "title": "Tarkibida polisaxaridlar to'plovchi dorivor o'simliklar va mahsulotlar",
    "task": "Mavzuga oid amaliy ko'nikmalarni o'zlashtirish"
  },
  {
    "n": 6,
    "group": "poli",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Dengiz karami, zig'ir urug'i, katta zubturum barglari shilliq moddalariga qora tush va metilen ko'ki bilan, kraxmalga lyugol eritmasi bilan sifat reaksiya qilish, chinligini aniqlash",
    "task": ""
  },
  {
    "n": 7,
    "group": "poli",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "NTX bilan taqqoslash. Zig'ir urug'i poroshogidagi shilliq moddalarga, yog'larga Sudan III reaktivi bilan reaksiya qilish, chinligini aniqlash",
    "task": ""
  },
  {
    "n": 8,
    "group": "vit",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 3,
    "title": "Tarkibida vitamin bo'lgan dorivor o'simliklar va mahsulotlar",
    "task": "Referat tayyorlash"
  },
  {
    "n": 9,
    "group": "vit",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Na'matak turlari, makkajo'xori, tirnoqgul, gazanda, jag'-jag', chakanda, qoraqat mahsulotlarining makroskopik tahlili",
    "task": ""
  },
  {
    "n": 10,
    "group": "vit",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Na'matak turlari, makkajo'xori, tirnoqgul, gazanda, jag'-jag', chakanda, qoraqat mahsulotlarining mikroskopik tahlili",
    "task": ""
  },
  {
    "n": 11,
    "group": "lip",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 3,
    "title": "Tarkibida lipidlar bo'lgan dorivor o'simlik va mahsulotlar",
    "task": "Mavzuga oid amaliy ko'nikmalarni o'zlashtirish"
  },
  {
    "n": 12,
    "group": "lip",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Kanakunjut, bodom, shaftoli, kungaboqar, zig'ir, paxta moylarining to'liq tavsifi. Baliq moyi, lanolin haqida ma'lumot berish",
    "task": ""
  },
  {
    "n": 13,
    "group": "lip",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Bodom, kungaboqar, zig'ir, paxta moyi, lanolin mahsulotlarining makroskopik tahlili, NTXga taqqoslab sifati to'g'risida xulosa chiqarish",
    "task": ""
  },
  {
    "n": 14,
    "group": "terp",
    "type": "N",
    "hours": 2,
    "self": 6,
    "sem": 3,
    "title": "Tarkibida terpenoidlar saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Mavzuga oid amaliy ko'nikmalarni o'zlashtirish"
  },
  {
    "n": 15,
    "group": "terp",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Qalampir yalpiz, dorivor mavrak, marmarak, kashnich, arpabodiyon, dorixona ukropi urug'i mahsulotlarini makroskopik va mikroskopik to'liq tahlil qilish",
    "task": ""
  },
  {
    "n": 16,
    "group": "terp",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Dorivor moychechak guli, evkalipt, valeriana ildizi mahsulotlarining tashqi ko'rinishi. Sariq andiz, bo'ymadaron, qayin bargi mahsulotlarini makroskopik tahlil qilish",
    "task": ""
  },
  {
    "n": 17,
    "group": "alk",
    "type": "N",
    "hours": 2,
    "self": 4,
    "sem": 3,
    "title": "Tarkibida alkaloid saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Mavzuga oid amaliy ko'nikmalarni o'zlashtirish"
  },
  {
    "n": 18,
    "group": "alk",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Cho'l va tog' efedrasi, mingdevona, belladonna, bangidevona, afsonak turlarining to'liq tavsifi. Isiriq, ituzum o'simliklarining qisqacha tasnifi",
    "task": ""
  },
  {
    "n": 19,
    "group": "alk",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Qoncho'p, oddiy zirk, afsonak turlari o'simliklarining to'liq tavsifi",
    "task": ""
  },
  {
    "n": 20,
    "group": "glik",
    "type": "N",
    "hours": 2,
    "self": 6,
    "sem": 3,
    "title": "Tarkibida glikozidlar saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Mavzuga oid test savollari tuzish"
  },
  {
    "n": 21,
    "group": "glik",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Glikozid bo'lgan mahsulotlarni yig'ish, quritish, saqlash qoidalari, sinflarga bo'linishi, tibbiyotda qo'llanilishi",
    "task": ""
  },
  {
    "n": 22,
    "group": "glik",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Qizil va yirik gulli angishvonagul bargi, marvaridgul va bahorgi adonis yer ustki qismi mahsulotlarining makroskopik va mikroskopik tahlili",
    "task": ""
  },
  {
    "n": 23,
    "group": "mono",
    "type": "N",
    "hours": 2,
    "self": 4,
    "sem": 3,
    "title": "Tarkibida monoterpen glikozidi saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Referat tayyorlash"
  },
  {
    "n": 24,
    "group": "mono",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Qoqi ildizi, uchbarg o'simliklari mahsulotini makroskopik tahlil qilish. Morfologik belgilarini o'rganish",
    "task": ""
  },
  {
    "n": 25,
    "group": "yur",
    "type": "N",
    "hours": 2,
    "self": 6,
    "sem": 3,
    "title": "Tarkibida kardiotonik ta'sirga ega bo'lgan yurak glikozidi saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Referat, buklet, albom"
  },
  {
    "n": 26,
    "group": "yur",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 3,
    "title": "Biologik standartlash. Kardiotonik ta'sir etuvchi glikozidli mahsulotlarni tayyorlash, quritish, saqlash qoidalari",
    "task": ""
  },
  {
    "n": 27,
    "group": "yur",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Bahorgi adonis yer ustki qismi mahsulotlarining makroskopik va mikroskopik tahlili",
    "task": ""
  },
  {
    "n": 28,
    "group": "yur",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Marvaridgul o'simligi yer ustki qismi mahsulotlarining makroskopik va mikroskopik tahlili",
    "task": ""
  },
  {
    "n": 29,
    "group": "sap",
    "type": "N",
    "hours": 2,
    "self": 4,
    "sem": 4,
    "title": "Tarkibida saponin saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Referat, buklet, albom"
  },
  {
    "n": 30,
    "group": "sap",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Qizilmiya, shirinmiya turlarining lotincha nomlari. Makroskopik va mikroskopik tahlil qilish",
    "task": ""
  },
  {
    "n": 31,
    "group": "sap",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Qizilmiya, shirinmiya o'simligi poroshogining makroskopik va mikroskopik tuzilishi. Jenshen va uning o'rinbosarlarining tahlili",
    "task": ""
  },
  {
    "n": 32,
    "group": "fen",
    "type": "N",
    "hours": 2,
    "self": 6,
    "sem": 4,
    "title": "Tarkibida fenolglikozid saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Test, referat, albom"
  },
  {
    "n": 33,
    "group": "fen",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Toloknyanka, brusnika barglari mahsulotlarining tashqi ko'rinishi. Temir kuporosi (FeSO₄) kristali bilan arbutinga reaksiya qilish",
    "task": ""
  },
  {
    "n": 34,
    "group": "fen",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Toloknyanka, brusnika, uchrangli binafsha: kumarinlarga sifat reaksiyalari o'tkazish",
    "task": ""
  },
  {
    "n": 35,
    "group": "kum",
    "type": "N",
    "hours": 2,
    "self": 4,
    "sem": 4,
    "title": "Tarkibida kumarinlar saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Test, referat, albom"
  },
  {
    "n": 36,
    "group": "kum",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Kumarin saqlaydigan o'simliklardan tayyorlangan preparatlarning tibbiyotda qo'llanishi. Katta kella o'simligini to'liq tasvirlash",
    "task": ""
  },
  {
    "n": 37,
    "group": "kum",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Kumarin saqlaydigan pasternak, oqquray o'simliklarini sxema bo'yicha to'liq tasvirlash",
    "task": ""
  },
  {
    "n": 38,
    "group": "ant",
    "type": "N",
    "hours": 2,
    "self": 6,
    "sem": 4,
    "title": "Tarkibida antratsen unumlari saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Buklet, referat, albom"
  },
  {
    "n": 39,
    "group": "ant",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Frangula po'stlog'i tarkibidagi antraglikozidlarga KOH eritmasi bilan reaksiya qilish. Mahsulot tarkibidagi aralashmalarni aniqlash",
    "task": ""
  },
  {
    "n": 40,
    "group": "ant",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Tangut rovochi va otquloq ildizi mahsulotlarining tashqi ko'rinishini o'rganish. Antraglikozidlarga sifat reaksiyalari",
    "task": ""
  },
  {
    "n": 41,
    "group": "fla",
    "type": "N",
    "hours": 2,
    "self": 4,
    "sem": 4,
    "title": "Tarkibida flavonoidlar saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Buklet, albom, test"
  },
  {
    "n": 42,
    "group": "fla",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Flavonoid saqlaydigan mahsulotdan tayyorlangan preparatlarning tibbiyotda qo'llanishi",
    "task": ""
  },
  {
    "n": 43,
    "group": "fla",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Do'lana turlari, bo'znoch guli, dala qirqbo'g'imi, achchiq toron, ittikanak yer ustki qismi mahsulotlarining makroskopik tahlili. Chinligi, tozaligi, davlat standarti talabiga javob berishini aniqlash",
    "task": ""
  },
  {
    "n": 44,
    "group": "osh",
    "type": "N",
    "hours": 2,
    "self": 3,
    "sem": 4,
    "title": "Tarkibida oshlovchi moddalar saqlovchi dorivor o'simliklar va mahsulotlar",
    "task": "Buklet, albom, test"
  },
  {
    "n": 45,
    "group": "osh",
    "type": "N",
    "hours": 2,
    "self": 3,
    "sem": 4,
    "title": "Oshlovchi birikmalarni o'rganish, ko'proq to'planishiga ta'sir qiluvchi omillar. Fizik-kimyoviy xossalar. Sinflarga bo'linishi",
    "task": "Buklet, albom, test"
  },
  {
    "n": 46,
    "group": "osh",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Eman po'stlog'ining tashqi ko'rinishi, ko'ndalang kesimi va poroshogining mikroskopik tuzilishi",
    "task": ""
  },
  {
    "n": 47,
    "group": "osh",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Zangvizorba, ilonsimon toron, g'ozpanja, chernika o'simliklarining tashqi ko'rinishini o'rganish. Mahsulotdagi aralashmalarni aniqlash",
    "task": ""
  },
  {
    "n": 48,
    "group": "kam",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 4,
    "title": "Tarkibi kam o'rganilgan biologik faol modda saqlovchi va hayvonlardan olinadigan dorivor o'simliklar va mahsulotlar",
    "task": "Referat tayyorlash"
  },
  {
    "n": 49,
    "group": "kam",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 4,
    "title": "Asalari mahsulotlari: asal, asalari zahari, asalari ona suti (propolis) va ularning xossalari",
    "task": "Referat tayyorlash"
  },
  {
    "n": 50,
    "group": "kam",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Xalq tabobatida ishlatiladigan baliq yog'lari, zuluk, sut va sut mahsulotlari, asal, asalari zahari, propolis: to'liq tavsifi va chinligini aniqlash",
    "task": ""
  },
  {
    "n": 51,
    "group": "anq",
    "type": "N",
    "hours": 2,
    "self": 2,
    "sem": 4,
    "title": "Turli morfologik guruhga kiradigan noma'lum dorivor mahsulotlarni aniqlash",
    "task": "Referat tayyorlash"
  },
  {
    "n": 52,
    "group": "anq",
    "type": "A",
    "hours": 4,
    "self": 0,
    "sem": 4,
    "title": "Butun, yirik bo'laklarga bo'lingan, poroshoksimon va briket choy-yig'ma holidagi dorivor mahsulotlarni aniqlovchi kalit yordamida chinligini aniqlash",
    "task": ""
  }
];

export const cardOrder: CardId[] = [
  "tarix",
  "yig",
  "tahlil",
  "poli",
  "tan",
  "alk",
  "tio",
  "kam"
];

export const cards: Record<CardId, Card> = {
  "tarix": {
    "id": "tarix",
    "title": "Fan va uning tarixi",
    "facts": [
      {
        "text": "Farmakognoziya nomi yunoncha pharmakon (dori) va gnosis (bilim) so'zlaridan olingan. U XIX asrda alohida fan sifatida shakllangan.",
        "src": [
          1
        ]
      },
      {
        "text": "Beruniyning \"Saydana\" asari XI asrda yozilgan va farmakognoziya fanining dastlabki bosqichi hisoblanadi. Ibn Sinoning \"Al-Qonun\" asari ham dorivor o'simliklarni tavsiflaydi.",
        "src": [
          7,
          1
        ]
      },
      {
        "text": "Tibbiyotda hozir ham keng ishlatiladigan dorilarning taxminan 40 foizi o'simliklardan olinadi (manbadagi eski ko'rsatkich).",
        "src": [
          1
        ]
      }
    ],
    "note": "Manbalarda o'simliklar soni turlicha berilgan, shu sabab aniq raqam keltirilmadi."
  },
  "yig": {
    "id": "yig",
    "title": "Yig'ish, quritish, standartlash",
    "facts": [
      {
        "text": "Faol moddalar a'zo va davrga bog'liq to'planadi: yer ustki qismlar gullash davrida, meva va urug' to'liq pishganda, yer osti a'zolari vegetatsiya oxirida (ko'pincha kech kuzda).",
        "src": [
          1
        ]
      },
      {
        "text": "Kurtak: erta bahorda, barglar ochilmasdan. Po'stloq: erta bahorda, shira yurganda. Barg: gullashdan oldin yoki gullash paytida. Gul: gullash boshida. O't: gullash vaqtida.",
        "src": [
          1,
          7
        ]
      },
      {
        "text": "Yer ustki qismlar shudring qurigandan keyin kesiladi.",
        "src": [
          7
        ]
      },
      {
        "text": "Gul, barg, o't va kurtak soyada, shamollatiladigan joyda quritiladi. Meva, urug', po'stloq, ildiz, ildizpoya, tuganak va piyoz ochiq quyoshda quritiladi.",
        "src": [
          7
        ]
      },
      {
        "text": "Tabiiy zaxirani saqlash uchun 10–30 foiz o'simlik urug'lanishi va tiklanishi uchun qoldiriladi. Yer ustki a'zolardan taxminan 1/3, yer osti a'zolaridan 1/10–1/8 qismi olinadi.",
        "src": [
          1
        ]
      },
      {
        "text": "Quritilgan mahsulot standart holatga keltiriladi, qadoqlanadi va yorliq yopishtiriladi (GOST).",
        "src": [
          1
        ]
      }
    ],
    "note": "Manbadagi quritish haroratlari matni o'qib bo'lmaydigan darajada buzilgan, shuning uchun harorat chegaralari keltirilmadi."
  },
  "tahlil": {
    "id": "tahlil",
    "title": "Namuna olish va sifat ko'rsatkichlari",
    "facts": [
      {
        "text": "Yig'ma uchun o'rtacha analitik namuna 10 g. Qismlari ko'z va lupa bilan ajratiladi. Mayda mahsulotdan 25–30 ta bir xil bo'lak mikroskopda ko'riladi.",
        "src": [
          5
        ]
      },
      {
        "text": "Tekshiriladigan ko'rsatkichlar: asosiy faol modda miqdori, namlik, umumiy kul, HCl da erimaydigan kul, maydalik darajasi, organik va mineral aralashmalar.",
        "src": [
          5
        ]
      },
      {
        "text": "Yig'ma komponentlari maydalanib 0,18 mm li elakdan o'tkaziladi. Efir moylari 1:10 spirtli eritma sifatida sepiladi.",
        "src": [
          5
        ]
      },
      {
        "text": "Yig'ma qadoqlashdan oldin Farmakopeya qo'mitasi tasdiqlagan vaqtinchalik farmakopeya maqolasi (VFM) bo'lishi kerak.",
        "src": [
          5
        ]
      }
    ],
    "note": "Ombor zararkunandalari bo'yicha o'qilgan manbalarda ma'lumot topilmadi. Bu mavzu uchun darslikka qarang."
  },
  "poli": {
    "id": "poli",
    "title": "Polisaxaridlar va shilliq moddalar",
    "facts": [
      {
        "text": "Gomoglikanlarga kraxmal, inulin, kletchatka, geteroglikanlarga shilliq moddalar va yelimlar kiradi. Pektinlar galakturon kislota birliklaridan tuzilgan.",
        "src": [
          3
        ]
      },
      {
        "text": "Kraxmal yod bilan ko'k rang beradi. Manbalari: kartoshka (Amylum Solani), bug'doy (A. Tritici), makkajo'xori (A. Maydis), guruch (A. Oryzae).",
        "src": [
          3
        ]
      },
      {
        "text": "Inulin Asteraceae oilasi ildizlarida to'planadi (sikoriy, qoqi o't).",
        "src": [
          3
        ]
      },
      {
        "text": "Zig'ir urug'ida 5–12% shilliq va 30–48% quriydigan moy bor. U suvda 1:30 nisbatda bo'kadi.",
        "src": [
          3
        ]
      },
      {
        "text": "Laminariya (dengiz karami): laminarin 30% gacha, alginat kislota ~25%, yod 2,7–3%.",
        "src": [
          3
        ]
      },
      {
        "text": "Shilliq moddalarni aniqlash: ishqor bilan sariq rang; metilen ko'ki yoki CuSO₄ va NaOH shilliq hujayralarni to'q ko'k bo'yaydi.",
        "src": [
          3
        ]
      }
    ],
    "note": ""
  },
  "tan": {
    "id": "tan",
    "title": "Oshlovchi moddalar (tanidlar)",
    "facts": [
      {
        "text": "Tanidlar molekulyar massasi taxminan 500–3000 bo'lgan polifenollar. 500 dan kichik bo'lsa bog'lanish kuchsiz, 3000 dan katta bo'lsa kollagenga kira olmaydi.",
        "src": [
          2
        ]
      },
      {
        "text": "Ikki sinf: gidrolizlanuvchi (galloil- va ellagitaninlar) va kondensirlangan (katexin asosida).",
        "src": [
          2
        ]
      },
      {
        "text": "Tanin miqdori: Gallae tursicae 50–60%, Cortex Quercus (eman po'stlog'i) 7–20%, Polygonum bistorta ildizpoyasi 15–25%, Potentilla erecta ildizpoyasi 15–30%, Fructus myrtilli (chernika mevasi) 12% gacha.",
        "src": [
          2
        ]
      },
      {
        "text": "Sifat reaksiyasi: 10% suvli ajratma FeCl₃ bilan qora-yashil yoki qora-ko'k rang beradi. 1% jelatin eritmasi cho'kma hosil qiladi.",
        "src": [
          2
        ]
      },
      {
        "text": "Miqdoriy aniqlash: permanganatometriya (Levental–Kursanov usuli, indigosulfokislota indikatori).",
        "src": [
          2
        ]
      },
      {
        "text": "Ta'siri: qabul qiluvchi, antiseptik, qon to'xtatuvchi. Stomatit, gingivit, kuyish va yaralarda ishlatiladi.",
        "src": [
          2
        ]
      }
    ],
    "note": "Tanin foizlari manbada oraliq qiymat; xom ashyo partiyasiga qarab o'zgaradi."
  },
  "alk": {
    "id": "alk",
    "title": "Alkaloidlar",
    "facts": [
      {
        "text": "Alkaloidlar azot saqlovchi, asos xossali, kuchli fiziologik ta'sirli organik birikmalar. Yuqori o'simlik oilalarining taxminan 40 foizida uchraydi.",
        "src": [
          4
        ]
      },
      {
        "text": "Morfinni 1806-yilda Sertyurner kristall holda ajratgan.",
        "src": [
          4
        ]
      },
      {
        "text": "Alkaloidlar 11 ta tuzilish sinfiga bo'linadi (tropan, xinolin, izoxinolin, indol, purin va boshqalar).",
        "src": [
          4
        ]
      },
      {
        "text": "Umumiy cho'ktiruvchi reaktivlar: Vagner, Mayer, Dragendorf, Bertran, Sonnenshteyn, Sheybler. Alkaloid 2% sirka kislotali ajratmada tekshiriladi.",
        "src": [
          4
        ]
      },
      {
        "text": "Belladonna bargi: namlik ko'pi bilan 13%, umumiy kul ko'pi bilan 15%, alkaloid kamida 0,3%.",
        "src": [
          4
        ]
      },
      {
        "text": "Bangidevona (Hyoscyamus niger) bargi: namlik ko'pi bilan 14%, kul ko'pi bilan 20%, alkaloid kamida 0,05%.",
        "src": [
          4
        ]
      },
      {
        "text": "Tropan alkaloidlari Fromme usulida aniqlanadi: 1 ml 0,02 N HCl = 0,00578 g giossiamin.",
        "src": [
          4
        ]
      }
    ],
    "note": "Me'yor raqamlari eski farmakopeya asosida. Amaldagi me'yoriy hujjat bilan solishtiring."
  },
  "tio": {
    "id": "tio",
    "title": "Tio- va sianoglikozidlar",
    "facts": [
      {
        "text": "Tioglikozidlar S-glikozidlar bo'lib, tioglikozidaza ta'sirida parchalanadi. Misol: sarimsoq, piyoz, xantal.",
        "src": [
          6
        ]
      },
      {
        "text": "Qora xantal (Brassica nigra) urug'ida sinigrin bor. Mirozinaza uni glyukoza, kaliy bisulfat va allilizotiotsianatga parchalaydi. Preparat: xantal qog'ozi (Sinapismata).",
        "src": [
          6
        ]
      },
      {
        "text": "Sianoglikozidlardan tibbiyotda faqat amigdalin ishlatiladi. Achchiq bodom urug'ida taxminan 3% amigdalin va emulsin bor.",
        "src": [
          6
        ]
      },
      {
        "text": "Amigdalin gidrolizida 2 molekula glyukoza, sianid kislota (HCN) va benzaldegid hosil bo'ladi.",
        "src": [
          6
        ]
      },
      {
        "text": "Sifat reaksiyasi: ezilgan urug' suv bilan achchiq bodom hidi chiqaradi. Konsentrlangan H₂SO₄ qo'shilsa pushti rang paydo bo'ladi.",
        "src": [
          6
        ]
      },
      {
        "text": "Zaharli: 5–10 ta urug' bolani zaharlashi mumkin. Achchiq bodom suvida umumiy HCN 0,09–0,11% dan oshmasligi kerak.",
        "src": [
          6
        ]
      }
    ],
    "note": ""
  },
  "kam": {
    "id": "kam",
    "title": "Kam o'rganilgan va boshqa mahsulotlar",
    "facts": [
      {
        "text": "Maymunjon (Fructus Rubi idaei): meva qo'lda teriladi, 2,5–3,5 sm qalinlikda yoyilib 50–60 °C da quritiladi, qorayganlari tanlab olinadi. Organik kislotalar 22% gacha, C vitamini 45 mg% gacha.",
        "src": [
          6
        ]
      },
      {
        "text": "Levzeya (Rhaponticum carthamoides): ildizpoyasi avgust–sentabrda qazib olinadi. Tarkibida fitoekdizonlar bor, tonik sifatida ishlatiladi.",
        "src": [
          6
        ]
      },
      {
        "text": "Ortosifon (buyrak choyi) bargi siydik haydovchi sifatida damlama holida ishlatiladi.",
        "src": [
          6
        ]
      },
      {
        "text": "Uy sharoitida damlama va qaynatma 1–3 kun saqlanadi, chunki tez buziladi. Ko'pchilik o'simliklar uchun nisbat 1:10.",
        "src": [
          7
        ]
      }
    ],
    "note": "Nisbat va muddatlar xalq tabobati uchun umumiy qoida. Zaharli o'simliklarda nisbat boshqacha."
  }
};

export const vocab: Term[] = [
  {
    "latin": "Folium Belladonnae",
    "uz": "belladonna bargi"
  },
  {
    "latin": "Folium Menthae",
    "uz": "yalpiz bargi"
  },
  {
    "latin": "Semen Lini",
    "uz": "zig'ir urug'i"
  },
  {
    "latin": "Cortex Quercus",
    "uz": "eman po'stlog'i"
  },
  {
    "latin": "Fructus Rubi idaei",
    "uz": "maymunjon mevasi"
  },
  {
    "latin": "Oleum Ricini",
    "uz": "kanakunjut moyi"
  },
  {
    "latin": "Amylum Maydis",
    "uz": "makkajo'xori kraxmali"
  },
  {
    "latin": "Amylum Solani",
    "uz": "kartoshka kraxmali"
  },
  {
    "latin": "Folia Plantaginis majoris",
    "uz": "katta zubturum bargi"
  },
  {
    "latin": "Sinapismata",
    "uz": "xantal qog'ozi"
  },
  {
    "latin": "Fructus myrtilli",
    "uz": "chernika mevasi"
  },
  {
    "latin": "Gallae tursicae",
    "uz": "turk gallasi (tanin manbai)"
  },
  {
    "latin": "Radices Althaeae",
    "uz": "gulxayri ildizi"
  },
  {
    "latin": "Folia Farfarae",
    "uz": "ko'ka (oqqaldirmoq) bargi"
  },
  {
    "latin": "Flores Tiliae",
    "uz": "jo'ka (lipa) guli"
  },
  {
    "latin": "Fructus Rosae",
    "uz": "na'matak mevasi"
  },
  {
    "latin": "Fructus Hippophaes",
    "uz": "chakanda mevasi"
  },
  {
    "latin": "Flores Calendulae",
    "uz": "tirnoqgul guli"
  },
  {
    "latin": "Folia Urticae",
    "uz": "gazanda bargi"
  },
  {
    "latin": "Herba Bursae pastoris",
    "uz": "jag'-jag' yer ustki qismi"
  },
  {
    "latin": "Flores Lagochili",
    "uz": "bo'zulang guli"
  },
  {
    "latin": "Oleum Jecoris Aselli",
    "uz": "baliq moyi"
  },
  {
    "latin": "Oleum Amygdalarum",
    "uz": "bodom moyi"
  },
  {
    "latin": "Fructus Coriandri",
    "uz": "kashnich mevasi"
  },
  {
    "latin": "Fructus Anisi vulgaris",
    "uz": "arpabodiyon mevasi"
  },
  {
    "latin": "Fructus Foeniculi",
    "uz": "ukrop (arpabodiyon) mevasi"
  },
  {
    "latin": "Folia Menthae piperitae",
    "uz": "qalampir yalpiz bargi"
  },
  {
    "latin": "Folia Salviae",
    "uz": "marmarak (mavrak) bargi"
  },
  {
    "latin": "Herba Thymi",
    "uz": "tog'jambul yer ustki qismi"
  },
  {
    "latin": "Herba Serpylli",
    "uz": "chabrets yer ustki qismi"
  },
  {
    "latin": "Herba Origani",
    "uz": "tog'rayxon yer ustki qismi"
  },
  {
    "latin": "Flores Chamomillae",
    "uz": "moychechak guli"
  },
  {
    "latin": "Flores Arnicae",
    "uz": "arnika guli"
  },
  {
    "latin": "Rhizomata et radices Inulae",
    "uz": "andiz ildizpoyasi va ildizi"
  },
  {
    "latin": "Herba Millefolii",
    "uz": "bo'ymodaron yer ustki qismi"
  },
  {
    "latin": "Herba Absinthii",
    "uz": "achchiq shuvoq yer ustki qismi"
  },
  {
    "latin": "Folia Eucalypti",
    "uz": "evkalipt bargi"
  },
  {
    "latin": "Fructus Juniperi",
    "uz": "archa qubbasi"
  },
  {
    "latin": "Rhizomata cum radicibus Valerianae",
    "uz": "valeriana ildizpoyasi bilan ildizi"
  },
  {
    "latin": "Rhizomata Calami",
    "uz": "igir ildizpoyasi"
  },
  {
    "latin": "Strobuli Lupuli",
    "uz": "qulmoq qubbasi"
  },
  {
    "latin": "Folia Stramonii",
    "uz": "bangidevona bargi"
  },
  {
    "latin": "Folia Hyoscyami",
    "uz": "mingdevona bargi"
  },
  {
    "latin": "Fructus Capsici",
    "uz": "qalampir (garmdori) mevasi"
  },
  {
    "latin": "Herba Chelidonii",
    "uz": "qoncho'p yer ustki qismi"
  },
  {
    "latin": "Radix Rauwolfiae",
    "uz": "rauvolfiya ildizi"
  },
  {
    "latin": "Semina Strychni",
    "uz": "chilibuxa urug'i"
  },
  {
    "latin": "Herba Ephedrae",
    "uz": "efedra yer ustki qismi"
  },
  {
    "latin": "Folia Theae",
    "uz": "choy bargi"
  },
  {
    "latin": "Semina Sinapis",
    "uz": "xantal urug'i"
  },
  {
    "latin": "Folia Menyanthidis trifoliatae",
    "uz": "uchbarg bargi"
  },
  {
    "latin": "Radices Taraxaci",
    "uz": "qoqi ildizi"
  },
  {
    "latin": "Folia Digitalis",
    "uz": "angishvonagul bargi"
  },
  {
    "latin": "Semina Strophanthi",
    "uz": "strofant urug'i"
  },
  {
    "latin": "Herba Adonidis vernalis",
    "uz": "bahorgi adonis yer ustki qismi"
  },
  {
    "latin": "Folia et flores Convallariae",
    "uz": "marvaridgul bargi va guli"
  },
  {
    "latin": "Radices Glycyrrhizae",
    "uz": "qizilmiya ildizi"
  },
  {
    "latin": "Radices Ginseng",
    "uz": "jenshen ildizi"
  },
  {
    "latin": "Rhizomata cum radicibus Dioscoreae",
    "uz": "yams ildizpoyasi bilan ildizi"
  },
  {
    "latin": "Herba Tribuli",
    "uz": "temirtikan yer ustki qismi"
  },
  {
    "latin": "Folia Uvae ursi",
    "uz": "toloknyanka bargi"
  },
  {
    "latin": "Folia Vitis idaeae",
    "uz": "brusnika bargi"
  },
  {
    "latin": "Radices Rhodiolae",
    "uz": "rodiola ildizi"
  },
  {
    "latin": "Rhizomata Filicis maris",
    "uz": "erkak paparotnik ildizpoyasi"
  },
  {
    "latin": "Folia et fructus Sennae",
    "uz": "sano bargi va mevasi"
  },
  {
    "latin": "Cortex Frangulae",
    "uz": "frangula po'stlog'i"
  },
  {
    "latin": "Radix Rhei",
    "uz": "rovoch ildizi"
  },
  {
    "latin": "Fructus Rhamni catharticae",
    "uz": "tog'jumrut mevasi"
  },
  {
    "latin": "Radices Rumicis conferti",
    "uz": "otquloq ildizi"
  },
  {
    "latin": "Aloe",
    "uz": "sabur (aloe quritilgan shirasi)"
  },
  {
    "latin": "Fructus et flores Sophorae japonicae",
    "uz": "yapon sofora mevasi va guli"
  },
  {
    "latin": "Fructus et flores Crataegi",
    "uz": "do'lana mevasi va guli"
  },
  {
    "latin": "Herba Leonuri",
    "uz": "arslonquyruq yer ustki qismi"
  },
  {
    "latin": "Radices Scutellariae baicalensis",
    "uz": "baykal ko'kamaroni ildizi"
  },
  {
    "latin": "Herba Polygoni hydropiperis",
    "uz": "achchiq taron yer ustki qismi"
  },
  {
    "latin": "Herba Polygoni avicularis",
    "uz": "qushtaron yer ustki qismi"
  },
  {
    "latin": "Flores Helichrysi arenarii",
    "uz": "qumloq bo'znoch guli"
  },
  {
    "latin": "Flores Tanaceti",
    "uz": "dastarbosh guli"
  },
  {
    "latin": "Herba Bidentis",
    "uz": "qoraqiz yer ustki qismi"
  },
  {
    "latin": "Herba Equiseti arvensis",
    "uz": "dala qirqbo'g'imi yer ustki qismi"
  },
  {
    "latin": "Gallae chinensis",
    "uz": "xitoy gallasi"
  },
  {
    "latin": "Folia Rhus coriariae",
    "uz": "sumak bargi"
  },
  {
    "latin": "Rhizomata Bistortae",
    "uz": "ilonsimon taron ildizpoyasi"
  },
  {
    "latin": "Rhizomata Tormentillae",
    "uz": "g'ozpanja ildizpoyasi"
  },
  {
    "latin": "Herba Hyperici",
    "uz": "qizilpoycha (dalachoy) yer ustki qismi"
  },
  {
    "latin": "Fungus betulinus",
    "uz": "chaga (qayin zamburug'i)"
  },
  {
    "latin": "Folia Orthosiphonis",
    "uz": "ortosifon (buyrak choyi) bargi"
  },
  {
    "latin": "Propolis",
    "uz": "propolis (asalari elimi)"
  },
  {
    "latin": "Hirudines",
    "uz": "zuluklar"
  }
];

export const quiz: Question[] = [
  {
    "q": "Farmakognoziya so'zi qaysi yunoncha so'zlardan olingan?",
    "options": [
      "pharmakon va gnosis",
      "phyton va therapia",
      "botane va logos",
      "aroma va gnosis"
    ],
    "answer": 0,
    "explain": "Pharmakon — dori, gnosis — bilim."
  },
  {
    "q": "Yer osti a'zolari (ildiz, ildizpoya) qachon yig'iladi?",
    "options": [
      "Gullash boshida",
      "Vegetatsiya oxirida, ko'pincha kech kuzda",
      "Erta bahorda shira yurganda",
      "Faqat yozning o'rtasida"
    ],
    "answer": 1,
    "explain": "Yer osti a'zolarida faol moddalar vegetatsiya oxirida ko'p to'planadi."
  },
  {
    "q": "Quyidagilardan qaysi biri soyada quritiladi?",
    "options": [
      "Ildiz",
      "Po'stloq",
      "Gul va barg",
      "Urug'"
    ],
    "answer": 2,
    "explain": "Gul, barg, o't va kurtak soyada, shamollatiladigan joyda quritiladi."
  },
  {
    "q": "Tabiiy zaxirani saqlash uchun o'simliklarning necha foizi qoldiriladi?",
    "options": [
      "1–2%",
      "10–30%",
      "50–60%",
      "80% dan ko'p"
    ],
    "answer": 1,
    "explain": "10–30% o'simlik urug'lanish va tiklanish uchun qoldiriladi."
  },
  {
    "q": "Kraxmalga yod eritmasi qanday rang beradi?",
    "options": [
      "Qizil",
      "Sariq",
      "Ko'k",
      "Yashil"
    ],
    "answer": 2,
    "explain": "Kraxmal yod bilan ko'k rang beradi."
  },
  {
    "q": "Zig'ir urug'ida shilliq moddalar qancha bo'ladi?",
    "options": [
      "5–12%",
      "30–48%",
      "60–70%",
      "1% dan kam"
    ],
    "answer": 0,
    "explain": "Shilliq 5–12%, quriydigan moy esa 30–48%."
  },
  {
    "q": "Tanidlarning molekulyar massasi taxminan qancha?",
    "options": [
      "50–100",
      "500–3000",
      "10 000 dan ko'p",
      "100 000 dan ko'p"
    ],
    "answer": 1,
    "explain": "Taxminan 500–3000: undan kichigi kuchsiz bog'lanadi, kattasi kollagenga kira olmaydi."
  },
  {
    "q": "Tanidlarni aniqlash uchun FeCl₃ qanday rang beradi?",
    "options": [
      "Qora-yashil yoki qora-ko'k",
      "Och pushti",
      "Rangsiz",
      "To'q qizil"
    ],
    "answer": 0,
    "explain": "10% suvli ajratma FeCl₃ bilan qora-yashil yoki qora-ko'k rang beradi."
  },
  {
    "q": "Qaysi biri alkaloidlarni aniqlovchi umumiy reaktiv?",
    "options": [
      "Dragendorf reaktivi",
      "Lyugol eritmasi",
      "Sudan III",
      "Metilen ko'ki"
    ],
    "answer": 0,
    "explain": "Dragendorf, Vagner va Mayer reaktivlari alkaloidlar uchun umumiy."
  },
  {
    "q": "Belladonna bargida alkaloid miqdori kamida qancha bo'lishi kerak?",
    "options": [
      "0,05%",
      "0,3%",
      "3%",
      "13%"
    ],
    "answer": 1,
    "explain": "Manbada kamida 0,3% deb berilgan (namlik ≤13%, kul ≤15%)."
  },
  {
    "q": "Amigdalin gidrolizida nima hosil bo'ladi?",
    "options": [
      "Faqat glyukoza",
      "2 glyukoza, HCN va benzaldegid",
      "Allilizotiotsianat",
      "Kraxmal va yog'"
    ],
    "answer": 1,
    "explain": "2 molekula glyukoza + sianid kislota + benzaldegid."
  },
  {
    "q": "Qora xantal urug'idagi sinigrinni mirozinaza nimaga parchalaydi?",
    "options": [
      "Atropin va giossiamin",
      "Glyukoza, kaliy bisulfat va allilizotiotsianat",
      "Amigdalin va emulsin",
      "Inulin va pektin"
    ],
    "answer": 1,
    "explain": "Bu tioglikozid reaksiyasi; preparat — xantal qog'ozi."
  },
  {
    "q": "Yig'ma uchun o'rtacha analitik namuna qancha olinadi?",
    "options": [
      "1 g",
      "10 g",
      "100 g",
      "1 kg"
    ],
    "answer": 1,
    "explain": "Manbada 10 g deb ko'rsatilgan; mayda mahsulotdan 25–30 bo'lak mikroskopga olinadi."
  }
];

export const grades: Record<"N" | "A", Grade[]> = {
  "N": [
    {
      "mark": "5",
      "text": "Darsda faol qatnashgan, konspekti to'liq, bilim doirasi keng, javoblari to'liq va aniq."
    },
    {
      "mark": "4",
      "text": "Konspekti to'liq, javoblari to'liq emas, ayrim savollarni mustaqil yecha olmaydi."
    },
    {
      "mark": "3",
      "text": "Konspekti to'liq emas, nazariy bilim doirasi past, darsda qatnashishi passiv."
    },
    {
      "mark": "2",
      "text": "Darsga tayyor emas, dars jarayonida qatnashmaydi, konspekt yozmagan, savollarga javob bera olmaydi."
    }
  ],
  "A": [
    {
      "mark": "5",
      "text": "Nazariy bilimlarni amaliyotga tatbiq qila oladi, mustaqil fikrlaydi, amaliy ko'nikmalarni to'liq bajara oladi, kundalik daftarlari to'liq."
    },
    {
      "mark": "4",
      "text": "Nazariy bilimlari to'liq, amaliy ko'nikmalarni to'liq mustaqil bajara olmaydi, albomlari yo'q, daftarlari to'liq."
    },
    {
      "mark": "3",
      "text": "Nazariy bilimlari to'liq emas, amaliy ko'nikmalarni qiyinchilik bilan bajara oladi, albomlari to'liq emas."
    },
    {
      "mark": "2",
      "text": "Darsga tayyor emas, savollarga javob bera olmaydi, amaliy ko'nikmalarni bajara olmaydi, daftarlari to'liq emas."
    }
  ]
};

export const sources: Source[] = [
  {
    "id": 1,
    "url": "https://arxiv.uz/uz/documents/referatlar/tibbiyot/farmakognoziya-o-quv-tizimidagi-alohida-fan-mavzusidagi-ma-ruza-uchun-uslubiy-qo-llanma",
    "title": "Farmakognoziya: ma'ruza uchun uslubiy qo'llanma",
    "where": "arxiv.uz · 2019",
    "status": "full",
    "note": ""
  },
  {
    "id": 2,
    "url": "https://arxiv.uz/uz/documents/referatlar/tibbiyot/tarkibida-oshlovchi-moddalar-bo-lgan-o-simliklar-va-mahsulotlar-mavzusidagi-ma-ruza-uchun-uslubiy-qo-llanma",
    "title": "Tarkibida oshlovchi moddalar bo'lgan o'simliklar va mahsulotlar",
    "where": "arxiv.uz · 2019",
    "status": "full",
    "note": ""
  },
  {
    "id": 3,
    "url": "https://arxiv.uz/uz/documents/referatlar/tibbiyot/tarkibida-polisaxaridlar-bo-lgan-dorivor-o-simliklar-va-mahsulotlar-mavzusidagi-ma-ruza-uchun-uslubiy-qo-llanma",
    "title": "Tarkibida polisaxaridlar bo'lgan dorivor o'simliklar va mahsulotlar",
    "where": "arxiv.uz · 2019",
    "status": "full",
    "note": ""
  },
  {
    "id": 4,
    "url": "https://arxiv.uz/uz/documents/referatlar/tibbiyot/tarkibida-alkaloidlar-bo-lgan-dorivor-o-simliklar-va-mahsulotlar-mavzusidagi-ma-ruza-uchun-uslubiy-qo-llanma",
    "title": "Tarkibida alkaloidlar bo'lgan dorivor o'simliklar va mahsulotlar",
    "where": "arxiv.uz · 2019",
    "status": "part",
    "note": "Boshlang'ich yarmi (~45%) o'qildi."
  },
  {
    "id": 5,
    "url": "https://arxiv.uz/uz/documents/referatlar/tibbiyot/dorivor-yig-mala-mavzusidagi-ma-ruza-uchun-uslubiy-qo-llanma",
    "title": "Dorivor yig'mala mavzusidagi ma'ruza uchun uslubiy qo'llanma",
    "where": "arxiv.uz · 2019",
    "status": "full",
    "note": ""
  },
  {
    "id": 6,
    "url": "https://arxiv.uz/ru/documents/slaydlar/tibbiyot/tarkibi-kam-o-rganilgan-va-turli-guruhli-biologik-faol-moddalar-tioglikozidlar-sianoglikozidlar-saqlovchi-dorivor-o-simliklar-va-mahsulotlar",
    "title": "Tioglikozidlar, sianoglikozidlar saqlovchi o'simliklar (taqdimot)",
    "where": "arxiv.uz · 2024",
    "status": "full",
    "note": "Faqat matn o'qildi, rasmlar ko'rilmadi."
  },
  {
    "id": 7,
    "url": "https://arxiv.uz/uz/documents/referatlar/tibbiyot/fitoterapiya-asoslari",
    "title": "Fitoterapiya asoslari",
    "where": "arxiv.uz · 2019",
    "status": "part",
    "note": "Asosiy qismi o'qildi, oxirgi ~20% faqat qisqartma ko'rinishida."
  },
  {
    "id": 8,
    "url": "https://www.who.int/publications/i/item/9241546271",
    "title": "WHO: Good agricultural and collection practices (GACP) for medicinal plants",
    "where": "JSST · 2003 · 80 bet",
    "status": "cat",
    "note": "PDF'ga kirish rad etildi. Undan fakt olinmagan."
  },
  {
    "id": 9,
    "url": "https://www.who.int/publications/i/item/9789241500739",
    "title": "WHO: Quality control methods for herbal materials",
    "where": "JSST · 2011 · 187 bet",
    "status": "cat",
    "note": "PDF'ga kirish rad etildi. Undan fakt olinmagan."
  },
  {
    "id": 10,
    "url": "https://www.intechopen.com/books/8290",
    "title": "Pharmacognosy: Medicinal Plants (ochiq nashr)",
    "where": "IntechOpen · 2019 · 320 bet",
    "status": "cat",
    "note": "Faqat bob nomlari o'qildi."
  },
  {
    "id": 11,
    "url": "",
    "title": "Ma'ruza matnlari (1–22-ma'ruza, .docx)",
    "where": "Kurs materiallari · o'qituvchi materiallari",
    "status": "full",
    "note": "Fayllar to'liq o'qildi. Ma'ruzalardagi ba'zi nom va raqamlar tekshirilib, aniq bo'lmaganlari kiritilmadi."
  },
  {
    "id": 12,
    "url": "",
    "title": "Mavzular bo'yicha taqdimotlar (.ppt, .pptx, 39 ta)",
    "where": "Kurs materiallari · o'qituvchi materiallari",
    "status": "part",
    "note": "Barcha taqdimotlarning matni ajratib olindi, lekin faqat alkaloidlar taqdimoti batafsil ko'rildi. Qolganlari ma'ruza matnlarini takrorlaydi."
  }
];

export const sourceStatus: Record<SourceStatus, string> = {
  "full": "To'liq o'qildi",
  "part": "Qisman o'qildi",
  "cat": "Faqat katalog sahifasi"
};

export function groupOf(id: string): Group {
  const g = groups.find((x) => x.id === id);
  if (!g) throw new Error("Noma'lum bo'lim: " + id);
  return g;
}
