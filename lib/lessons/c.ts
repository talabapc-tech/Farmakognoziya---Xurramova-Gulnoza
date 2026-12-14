import type { Lesson } from "../lesson-types";

/** 29, 32, 35, 38, 41-mavzu darslari. */
export const lessonsC: Lesson[] = [
  {
    n: 29,
    title: "Tarkibida saponin saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Saponinlar: ko'pik beruvchi glikozidlar, ularning turlari va qizilmiya bilan jenshen misolida qo'llanishi.",
    minutes: 6,
    sections: [
      {
        title: "Saponin nima?",
        src: [7],
        blocks: [
          { t: "p", text: "Saponinlar suvda chayqatilganda sovunga o'xshash barqaror ko'pik hosil qiladigan glikozidlar. Nomi lotincha sapo (sovun) so'zidan olingan." },
          {
            t: "compare",
            title: "Aglikoni bo'yicha ikki tur",
            a: { name: "Steroid saponinlar", points: ["aglikoni steroid", "ba'zilari steroid dorilar uchun xom ashyo"] },
            b: { name: "Triterpen saponinlar", points: ["aglikoni triterpen", "qizilmiya, jenshen"] },
          },
          { t: "note", kind: "ehtiyot", text: "Saponinlar qon hujayralarini eritishi (gemoliz) mumkin. Shuning uchun ular og'iz orqali ishlatilganda xavfsizroq, qonga yuborilsa zaharli." },
        ],
      },
      {
        title: "Ko'pik sinovi",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Saponinlarni oddiy usulda aniqlash",
            steps: [
              { label: "Suvli ajratma tayyorlash" },
              { label: "Probirkani kuchli chayqatish" },
              { label: "Ko'pik barqarorligini ko'rish", sub: "Barqaror ko'pik saponinlarning borligini bildiradi." },
            ],
          },
        ],
      },
      {
        title: "Asosiy o'simliklar",
        src: [7],
        blocks: [
          {
            t: "plants",
            title: "Dasturdagi xom ashyolar",
            items: [
              { uz: "Qizilmiya, shirinmiya", latin: "Glycyrrhiza glabra", part: "Ildiz va ildizpoya", use: "Glitsirrizin saqlaydi: balg'am ko'chiruvchi, yallig'lanishga qarshi. Ta'mi shakardan ancha shirin." },
              { uz: "Jenshen", latin: "Panax ginseng", part: "Ildiz", use: "Tonik, charchoqda quvvat beruvchi." },
            ],
          },
          { t: "note", kind: "eslab", text: "Dasturdagi amaliy mashg'ulotda qizilmiya turlarining lotincha nomlari, poroshogining tuzilishi va jenshen o'rinbosarlari tahlil qilinadi." },
        ],
      },
    ],
    quiz: [
      { q: "Saponinlar suvda chayqatilganda nima hosil qiladi?", options: ["Cho'kma", "Barqaror ko'pik", "Gaz", "Rang"], answer: 1, explain: "Ko'pik hosil qilish saponinlarning asosiy belgisi." },
      { q: "Qizilmiya ildizida qaysi glikozid bor?", options: ["Atropin", "Glitsirrizin", "Arbutin", "Amigdalin"], answer: 1, explain: "Glitsirrizin triterpen saponin." },
      { q: "Saponinlar qonga yuborilsa nima bo'lishi mumkin?", options: ["Hech narsa", "Gemoliz", "Ishtaha ochiladi", "Uyqu"], answer: 1, explain: "Qon hujayralarini eritishi mumkin." },
    ],
  },

  {
    n: 32,
    title: "Tarkibida fenolglikozid saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Arbutin va uni saqlovchi toloknyanka hamda brusnika barglari, siydik yo'li antiseptigi.",
    minutes: 5,
    sections: [
      {
        title: "Fenolglikozidlar",
        src: [],
        blocks: [
          { t: "p", text: "Fenolglikozidlarning aglikoni fenol xossali modda. Dorivor xom ashyoda eng muhimi arbutin." },
          { t: "react", title: "Arbutinning gidrolizi", left: ["arbutin", "H₂O"], via: "ferment yoki kislota", right: ["glyukoza", "gidroxinon"], note: "Gidroxinon siydik yo'llarida antiseptik ta'sir beradi." },
        ],
      },
      {
        title: "Asosiy o'simliklar",
        src: [],
        blocks: [
          {
            t: "plants",
            title: "Arbutin saqlovchi barglar",
            items: [
              { uz: "Toloknyanka", latin: "Arctostaphylos uva-ursi", part: "Barg", use: "Siydik yo'llari yallig'lanishida antiseptik va siydik haydovchi." },
              { uz: "Brusnika", latin: "Vaccinium vitis-idaea", part: "Barg", use: "Arbutin saqlaydi, siydik yo'llari antiseptigi." },
            ],
          },
          { t: "note", kind: "muhim", text: "Arbutinning antiseptik ta'siri ishqoriy muhitda kuchli bo'ladi. Shu sababli ba'zan ichish uchun ishqoriy suv tavsiya etiladi." },
        ],
      },
      {
        title: "Tahlil",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Arbutinga sifat reaksiyasi",
            steps: [
              { label: "Barg ajratmasini tayyorlash" },
              { label: "Temir kuporosi (FeSO₄) kristalini qo'shish" },
              { label: "Rang o'zgarishini kuzatish", sub: "Arbutin bo'lsa eritma rangi o'zgaradi." },
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Arbutin gidrolizlanganda qaysi antiseptik modda hosil bo'ladi?", options: ["Gidroxinon", "Mentol", "Atropin", "Inulin"], answer: 0, explain: "Glyukoza va gidroxinon hosil bo'ladi." },
      { q: "Qaysi o'simlik bargida arbutin bor?", options: ["Toloknyanka", "Zig'ir", "Qoqi o't", "Marvaridgul"], answer: 0, explain: "Arctostaphylos uva-ursi bargi arbutin saqlaydi." },
      { q: "Arbutin asosan qaysi a'zolar uchun antiseptik?", options: ["Siydik yo'llari", "Yurak", "Ko'z", "Teri"], answer: 0, explain: "Gidroxinon siydik yo'llarida ta'sir qiladi." },
    ],
  },

  {
    n: 35,
    title: "Tarkibida kumarinlar saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Kumarinlar va furokumarinlar: tuzilishi, lakton sinovi va qo'llanishi.",
    minutes: 6,
    sections: [
      {
        title: "Kumarinlar",
        src: [],
        blocks: [
          { t: "p", text: "Kumarinlar benzo-alfa-piron tuzilishli birikmalar, ya'ni lakton halqali. Ularning ba'zilari terini nurga sezgir qiladi." },
          {
            t: "tree",
            title: "Kumarinlar guruhlari",
            root: "Kumarinlar",
            groups: [
              { name: "Oddiy kumarinlar", items: ["kumarin, umbelliferon"] },
              { name: "Furokumarinlar", items: ["terini nurga sezgir qiladi", "psoralen, bergapten"] },
              { name: "Piranokumarinlar", items: ["halqa piran bilan birikkan"] },
            ],
          },
        ],
      },
      {
        title: "Ta'siri",
        src: [],
        blocks: [
          {
            t: "table",
            title: "Kumarinlarning dorivor ta'siri",
            head: ["Guruh", "Ta'siri"],
            rows: [
              ["Furokumarinlar", "Ultrabinafsha nur bilan birga teri pigmentatsiyasi buzilishlarida (vitiligo) ishlatiladi."],
              ["Ba'zi kumarinlar", "Qon ivishini sustlashtiradi (masalan dikumarol)."],
              ["Boshqalar", "Spazmolitik, tomir kengaytiruvchi."],
            ],
          },
          { t: "note", kind: "ehtiyot", text: "Furokumarin saqlovchi o'simlik sharbati terida quyoshda kuyish va dog' qoldirishi mumkin." },
        ],
      },
      {
        title: "Lakton sinovi",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Kumarinlarga sifat reaksiyasi",
            steps: [
              { label: "Ajratmaga ishqor qo'shib qizdirish", sub: "Lakton halqa ochiladi, eritma tiniqlashadi." },
              { label: "Kislota qo'shish", sub: "Halqa qayta yopiladi, eritma loyqalanadi." },
              { label: "UV nurda ko'rish", sub: "Kumarinlar ko'k yoki yashil nur chiqaradi (lyuminessensiya)." },
            ],
          },
        ],
      },
      {
        title: "Dasturdagi o'simliklar",
        src: [],
        blocks: [
          {
            t: "plants",
            title: "Kumarin saqlovchilar",
            items: [
              { uz: "Pasternak", latin: "Pastinaca sativa", part: "Meva", use: "Furokumarinlar manbai." },
              { uz: "Uchrangli binafsha", latin: "Viola tricolor", part: "O't", use: "Kumarinli qo'shimcha xom ashyo." },
              { uz: "Katta kella va oqquray", latin: "dastur bo'yicha", part: "O't, meva", use: "Sxema bo'yicha to'liq tavsiflanadi (37-mavzu)." },
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Kumarinlarning asosiy tuzilish belgisi nima?", options: ["Lakton halqa", "Azot", "Steroid yadro", "Shakar qoldig'i"], answer: 0, explain: "Benzo-alfa-piron, ya'ni lakton." },
      { q: "Furokumarinlar teriga qanday ta'sir qiladi?", options: ["Nurga sezgir qiladi", "Sovitadi", "Qotiradi", "Hech qanday"], answer: 0, explain: "Fotosensibilizator ta'sir." },
      { q: "Lakton sinovida ishqor qo'shib qizdirilganda nima bo'ladi?", options: ["Halqa ochiladi", "Cho'kma tushadi", "Gaz chiqadi", "Eritma qorayadi"], answer: 0, explain: "Kislota qo'shilganda halqa yana yopiladi." },
    ],
  },

  {
    n: 38,
    title: "Tarkibida antratsen unumlari saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Antraglikozidlar: surgi ta'sirli o'simliklar, Borntreger reaksiyasi va xavfsizlik.",
    minutes: 7,
    sections: [
      {
        title: "Antratsen unumlari",
        src: [],
        blocks: [
          { t: "p", text: "Antratsen unumlari, asosan antraxinonlar, ko'pincha glikozid holida bo'ladi. Ularning ko'pchiligi yo'g'on ichak harakatini kuchaytirib, surgi ta'sir beradi." },
          {
            t: "flow",
            title: "Ta'sir yo'li",
            steps: [
              { label: "Ichga qabul qilinadi" },
              { label: "Yo'g'on ichakda aglikon ajraladi" },
              { label: "Ichak harakati kuchayadi", sub: "Ta'sir odatda bir necha soatdan keyin boshlanadi." },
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
            title: "Surgi xom ashyolar",
            items: [
              { uz: "Frangula po'stlog'i", latin: "Frangula alnus", part: "Po'stloq", use: "Surgi. Yangi po'stloq qusdiradi, shuning uchun bir yil saqlangach ishlatiladi." },
              { uz: "Tangut rovochi", latin: "Rheum palmatum var. tanguticum", part: "Ildiz va ildizpoya", use: "Kichik dozada qabul qiluvchi, katta dozada surgi." },
              { uz: "Otquloq", latin: "Rumex", part: "Ildiz", use: "Antratsen unumlari saqlaydi, surgi va qabul qiluvchi." },
            ],
          },
        ],
      },
      {
        title: "Borntreger reaksiyasi",
        src: [],
        blocks: [
          { t: "react", title: "Antratsen unumlariga sifat reaksiyasi", left: ["ajratma", "KOH yoki ammiak"], right: ["qizil-pushti rang"], note: "Dasturdagi amaliy mashg'ulotda frangula po'stlog'ida KOH eritmasi bilan o'tkaziladi." },
          { t: "note", kind: "ehtiyot", text: "Homiladorlikda va ichak to'siqlarida surgi dorilar ehtiyot bilan, faqat vrach maslahati bilan ishlatiladi." },
        ],
      },
    ],
    quiz: [
      { q: "Antratsen unumlari asosan qanday ta'sir beradi?", options: ["Surgi", "Qon to'xtatuvchi", "Uyqu keltiruvchi", "Isitma tushiruvchi"], answer: 0, explain: "Yo'g'on ichak harakatini kuchaytiradi." },
      { q: "Borntreger reaksiyasida qanday rang hosil bo'ladi?", options: ["Qizil-pushti", "Ko'k", "Yashil", "Rangsiz"], answer: 0, explain: "Ishqor ta'sirida qizil-pushti rang paydo bo'ladi." },
      { q: "Frangula po'stlog'i nega yangi ishlatilmaydi?", options: ["Qusdiradi", "Rangi o'chadi", "Narxi qimmat", "Hidsiz bo'ladi"], answer: 0, explain: "Yangi po'stloq qusdiradi, saqlangach yumshoq ta'sir qiladi." },
    ],
  },

  {
    n: 41,
    title: "Tarkibida flavonoidlar saqlovchi dorivor o'simliklar va mahsulotlar",
    lead: "Flavonoidlar sinflari, ta'siri va rangining muhitga bog'liqligi.",
    minutes: 6,
    sections: [
      {
        title: "Flavonoid nima?",
        src: [],
        blocks: [
          { t: "p", text: "Flavonoidlar o'simlik pigmentlari. Asosi C6–C3–C6 tuzilishli, ya'ni ikki benzol halqasi uch uglerodli zanjir bilan bog'langan." },
          {
            t: "tree",
            title: "Flavonoid sinflari",
            root: "Flavonoidlar",
            groups: [
              { name: "Flavonlar va flavonollar", items: ["sariq pigmentlar", "kversetin, rutin"] },
              { name: "Flavanonlar", items: ["sitrus mevalarida"] },
              { name: "Antotsianlar", items: ["qizil, binafsha, ko'k ranglar", "meva va gullarda"] },
              { name: "Izoflavonlar", items: ["dukkaklilarda"] },
            ],
          },
        ],
      },
      {
        title: "Antotsianlar rangi",
        src: [],
        blocks: [
          {
            t: "scale",
            title: "Antotsian rangi muhitga qarab o'zgaradi",
            stops: [
              { label: "Kislotali: qizil", color: "#d6455d" },
              { label: "Neytral: binafsha", color: "#7a4fb5" },
              { label: "Ishqoriy: ko'k", color: "#3b66c4" },
            ],
            note: "Shuning uchun gul va mevalarning rangi quritishda va saqlashda o'zgarishi mumkin.",
          },
        ],
      },
      {
        title: "Ta'siri va o'simliklar",
        src: [],
        blocks: [
          {
            t: "table",
            title: "Flavonoidlarning dorivor ta'siri",
            head: ["Ta'sir", "Izoh"],
            rows: [
              ["P vitamini ta'siri", "Kapillyar devorlarini mustahkamlaydi."],
              ["Spazmolitik", "Silliq mushaklarni bo'shashtiradi."],
              ["Siydik haydovchi", "Masalan dala qirqbo'g'imi."],
              ["Yurakka ta'sir", "Do'lana yurak faoliyatini yaxshilaydi."],
            ],
          },
          {
            t: "plants",
            title: "Dasturdagi xom ashyolar",
            items: [
              { uz: "Do'lana", latin: "Crataegus", part: "Gul va meva", use: "Yurak faoliyatini yaxshilaydi." },
              { uz: "Dala qirqbo'g'imi", latin: "Equisetum arvense", part: "O't", use: "Siydik haydovchi." },
              { uz: "Bo'znoch, achchiq toron, ittikanak", latin: "dastur bo'yicha", part: "Gul va o't", use: "43-mavzuda makroskopik tahlil qilinadi." },
            ],
          },
        ],
      },
      {
        title: "Sifat reaksiyasi",
        src: [],
        blocks: [
          {
            t: "flow",
            title: "Sianidin (Shinoda) sinovi",
            steps: [
              { label: "Spirtli ajratma" },
              { label: "Magniy qipig'i va konsentrlangan HCl qo'shish" },
              { label: "Rang o'zgarishi", sub: "Pushti yoki qizil rang flavonoidlarning borligini bildiradi." },
            ],
          },
        ],
      },
    ],
    quiz: [
      { q: "Flavonoidlarning asosiy tuzilishi qaysi?", options: ["C6–C3–C6", "Steroid yadro", "Tropan", "Faqat shakar"], answer: 0, explain: "Ikki benzol halqasi va uch uglerodli zanjir." },
      { q: "P vitamini ta'siri nimani bildiradi?", options: ["Kapillyarlarni mustahkamlash", "Qonni suyultirish", "Uyquni yaxshilash", "Ishtahani ochish"], answer: 0, explain: "Flavonoidlar kapillyar o'tkazuvchanligini kamaytiradi." },
      { q: "Antotsianlar ishqoriy muhitda qanday rang beradi?", options: ["Qizil", "Ko'k", "Sariq", "Rangsiz"], answer: 1, explain: "Kislotali muhitda qizil, ishqoriyda ko'k." },
    ],
  },
];
