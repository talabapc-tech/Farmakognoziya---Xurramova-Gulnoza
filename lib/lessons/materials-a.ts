import type { Section } from "../lesson-types";

/**
 * Kurs materiallari (22 ta ma'ruza matni va mavzu taqdimotlari) asosida qo'shilgan bo'limlar.
 * src: [11] ma'ruza matnlari, [12] taqdimotlar. Kalit: mavzu raqami.
 * 1, 2, 5, 8, 11-mavzular.
 */
export const materialsA: Record<number, Section[]> = {
  1: [
    {
      title: "Tarix: ma'ruza matnidagi ma'lumotlar",
      src: [11],
      blocks: [
        {
          t: "time",
          title: "Qadimgi va o'rta asr manbalari",
          items: [
            { when: "Eramizdan avval 2000 yil", what: "Misrda kanakunjut ekilgani ma'lum bo'lgan." },
            { when: "Qadimgi Hindiston", what: "Vrach Sushruta yozgan «Yajur-veda» («Hayot haqidagi fan») kitobida 700 xil dorivor o'simlik bayon etilgan." },
            { when: "I asr", what: "Dioskoridning «Materia medica» kitobi lotin tiliga tarjima qilingan. Unda ko'p dorivor o'simlik tasvirlangan va u Yevropa olimlari uchun XVI asrgacha qo'llanma bo'lgan." },
            { when: "II asr (taxminan 150-yil)", what: "Rim vrachi Galen kitobida 304 ta dorivor o'simlik, 80 ta hayvon va 60 ta mineral moddadan olingan dorilar tasvirlangan. Uning dorilari XIX asrgacha ahamiyatini saqlagan." },
            { when: "XI asr", what: "Beruniyning «As-Saydana» («Tabobatda dorishunoslik») asarida sharqda ishlatilgan 750 ta dorivor o'simlik tasvirlangan." },
            { when: "1020-yil", what: "Ibn Sinoning 5 tomli «Al-Qonun» («Tibbiyot qonunlari») asari bosilgan. Ma'ruza matniga ko'ra, unda 811 ta dori vositasi tasvirlangan." },
            { when: "XIII asr", what: "Birinchi arab farmakopeyasi «Karabadini» chiqqan va birinchi dorixonalar ochilgan." },
            { when: "1620-yil", what: "Dorixona va vrachlar ishini boshqaradigan idora (Aptekarskiy prikaz) tashkil etilgan." },
          ],
        },
        {
          t: "list",
          title: "Ma'ruzada nomi keltirilgan olimlar",
          items: [
            "Gippokrat, Aristotel, Teofrast va Dioskorid: fanning rivojiga katta hissa qo'shgan.",
            "Ibn Sino (980–1037): Buxoroning hozirgi Afshona qishlog'ida tug'ilgan.",
            "Beruniy, Al-Xorazmiy va boshqalar: O'rta Osiyoda dorivor o'simliklar bilan davolashni rivojlantirgan.",
            "Akademiklar O.S. Sodiqov va S.Yu. Yunusov hamda ularning shogirdlari: dorivor o'simliklarni topish, ulardan faol modda ajratish va tibbiyotga joriy etishda katta xizmat qilgan.",
          ],
        },
        {
          t: "note",
          kind: "eslab",
          text: "Ma'ruza matnida «pharmakon» so'zi «zahar, dori» deb izohlangan: qadimgi yunon tilida bu so'z ikkala ma'noni bergan. Doza zaharni dorigaga aylantiradi.",
        },
        {
          t: "p",
          text: "Ma'ruzada aytilishicha, O'zbekiston florasida yovvoyi o'sadigan va boshqa 100 dan ortiq o'simlik mahsulotlari (Ibn Sino qo'llagan) hozir ham ilmiy tibbiyotda ishlatiladi. Misol sifatida qashqarbeda, piyoz, yovvoyi sabzi, ferula, chilonjiyda, petrushka, darmana, sedana, sarimsoq, sachratqi, qovoq, qora zira, ajgon, behi, paxta va qalampirmunchoq nomlari keltirilgan.",
        },
      ],
    },
    {
      title: "Ilmiy yo'nalishlar va tayyorlash tartibi",
      src: [11],
      blocks: [
        {
          t: "list",
          title: "Farmakognoziyaning asosiy ilmiy yo'nalishlari",
          items: [
            "Dorivor o'simliklarni yuqori samarali fitopreparatlar manbai sifatida o'rganish (kimyoviy tarkibini chuqur tadqiq qilish).",
            "Yangi dorivor o'simliklarni izlab topish va amaliyotga joriy etish: xalq tabobati o'simliklarini o'rganish, bir turkum yoki oila ichidagi qardosh o'simliklarni solishtirish, hudud o'simliklarini kumarin, alkaloid, glikozidlarga yalpisiga tekshirish.",
            "Dorivor mahsulotlar va yangi fitopreparatlar uchun normativ-texnik hujjat (NTH) tuzish.",
            "Resursshunoslik ishlari va dorivor o'simliklarni muhofaza qilish.",
          ],
        },
        {
          t: "flow",
          title: "Dorivor mahsulot tayyorlash bosqichlari",
          steps: [
            { label: "Tayyorlashni uyushtirish" },
            { label: "Yig'ish", sub: "Faol modda to'planadigan a'zo yig'iladi." },
            { label: "Quritish" },
            { label: "Standart holatga keltirish" },
            { label: "Omborda maydalash" },
            { label: "Qadoqlash" },
          ],
        },
        {
          t: "list",
          title: "Tayyorlash uchun joy tanlashda e'tibor beriladigan shartlar",
          items: [
            "O'simlik ko'p va to'p-to'p bo'lib o'sishi kerak.",
            "O'sadigan joy transport yo'liga yaqin bo'lishi kerak.",
            "Tayyorlash joyi aholi yashaydigan joyga yaqin bo'lishi kerak.",
            "Mahsulot imkon qadar yig'ilgan joyning o'zida quritiladi.",
          ],
        },
        {
          t: "list",
          title: "Boshqa fanlar bilan bog'liqligi",
          items: [
            "O'simlik a'zolarida kechadigan biokimyoviy jarayonlar.",
            "Kimyoviy tarkibning o'zgarishiga ta'sir qiluvchi omillar.",
            "Dorivor o'simliklar tasnifi: polisaxaridlar, vitaminlar, lipidlar, terpenoidlar va boshqalar.",
            "Xom ashyo zaxirasi, import va eksport, tayyorlov tashkilotlari, tejamkor foydalanish va ekologik muammolar.",
          ],
        },
      ],
    },
    {
      title: "Dorivor yig'malar va choylar",
      src: [11],
      blocks: [
        {
          t: "p",
          text: "Dorivor yig'ma (Species) bir necha dorivor o'simlik mahsuloti maydalangan qismlarining aralashmasi bo'lib, ma'lum kasallikni davolashga mo'ljallangan. Yig'ma va choylar qat'iy dozalarga bo'linmagan: uy sharoitida ma'lum miqdor olinib, qaynoq suvda damlanadi yoki qaynatiladi.",
        },
        {
          t: "list",
          title: "Ishlatilishiga ko'ra 4 tur",
          items: [
            "Og'rigan joyga qizdirib (yoki qaynatib) bosiladigan yoki bog'lanadigan.",
            "Vanna qilish uchun mo'ljallangan.",
            "Damlama va qaynatma tayyorlab ichish uchun.",
            "Chekish uchun tavsiya etilgan.",
          ],
        },
        {
          t: "table",
          title: "Sanoat chiqaradigan ayrim yig'malar (ma'ruza matnidan)",
          head: ["Yig'ma", "Tarkibi"],
          rows: [
            ["El haydovchi", "qalampir yalpiz bargi, fenxel mevasi, valeriana ildizpoyasi bilan ildizi"],
            ["Ko'krak yig'masi № 1", "gulxayri ildizi, oqqaldirmoq (ko'ka) bargi, tog'rayxon yer ustki qismi"],
            ["Ko'krak yig'masi № 2", "oqqaldirmoq bargi, zubturum bargi, qizilmiya ildizi"],
            ["Ko'krak yig'masi № 3", "gulxayri ildizi, qizilmiya ildizi, fenxel mevasi"],
            ["Ishtaha ochuvchi", "achchiq shuvoq (yer ustki qismi), bo'ymodaron (yer ustki qismi yoki guli)"],
            ["O't haydovchi № 1", "qumloq bo'znoch guli, uchbarg bargi, qalampir yalpiz bargi, kashnich mevasi"],
            ["O't haydovchi № 2", "qumloq bo'znoch guli, bo'ymodaron, qalampir yalpiz bargi, kashnich mevasi"],
            ["Siydik haydovchi № 1", "toloknyanka bargi, bo'tako'z guli, qizilmiya ildizi"],
            ["Siydik haydovchi № 2", "toloknyanka bargi, qizilmiya ildizi, archa mevasi"],
          ],
        },
        {
          t: "p",
          text: "Shu yo'nalishda yana terlatuvchi (№ 1, № 2), tinchlantiruvchi, tomoq chayish uchun, yumshatuvchi, vitaminli, ko'p vitaminli, surgi (№ 1, 2) va bavosilga qarshi yig'malar chiqariladi.",
        },
        {
          t: "list",
          title: "Yig'ma qanday tayyorlanadi va tekshiriladi?",
          items: [
            "Mahsulotlar korxonada maydalanadi: barg, yer ustki qism va po'stloq qirqiladi, ildiz va ildizpoya shakli va qattiqligiga qarab qirqib maydalanadi, meva va urug' tegirmonda maydalanadi. Maydalanish darajasi shu yig'ma uchun tuzilgan hujjatda ko'rsatiladi.",
            "Maydalangan mahsulot elanib, changidan ajratiladi. Efir moyi yig'maga spirtli eritma (1:10) holida purkab aralashtiriladi.",
            "Chinligini aniqlash uchun o'rtacha namuna tekis joyga yoyilib, qismlari ko'z va lupa bilan ajratiladi. Aniqlash qiyin mayda bo'laklardan 25–30 tasi olinib mikroskopda tekshiriladi.",
            "Poroshok bo'lib ketgan qismi poroshok mahsulotlarni tahlil qilish ko'rsatma-kaliti bo'yicha tekshiriladi.",
            "Raqamli ko'rsatkichlar: asosiy faol moddaning miqdori, namlik, umumiy kul va 10% xlorid kislotada erimaydigan kul, maydalanganlik darajasi, organik va mineral aralashmalar.",
          ],
        },
        {
          t: "note",
          kind: "ehtiyot",
          text: "Murakkab tarkibli yig'malar (masalan, ma'ruzada tilga olingan Zdrenko yig'masi) faqat vrach ko'rsatmasi va nazorati ostida ishlatilgan. Yig'ma va choylar mustaqil davo emas.",
        },
      ],
    },
  ],

  2: [
    {
      title: "Mahsulotni qabul qilish qoidalari",
      src: [11],
      blocks: [
        {
          t: "flow",
          title: "Partiyani qabul qilishda (GOST 6076-51)",
          steps: [
            { label: "Umumiy ko'rik", sub: "Qabul qilinayotgan partiyaning tashqi ko'rinishi tekshiriladi." },
            { label: "Ochish joyini tanlash", sub: "Upakovka ochiladigan joy tanlanadi." },
            { label: "Bir xillik va nuqson", sub: "Partiyaning bir xilligi va nuqsonlari aniqlanadi." },
            { label: "O'rtacha namuna olish" },
          ],
        },
        {
          t: "table",
          title: "Nechta o'rin ochiladi?",
          head: ["Partiyada o'rin soni", "Ochiladigan o'rinlar"],
          rows: [
            ["5 tagacha", "hammasi"],
            ["10 ta", "5 tasi"],
            ["10 tadan ko'p", "dastlabki 5 ta, undan keyin har 10 tadan 1 tasi"],
          ],
        },
        {
          t: "p",
          text: "Upakovka ochilganda mahsulotning rangi, maydaligi, namligi, tozaligi, hidi va bir xilligiga e'tibor beriladi. Bir xil bo'lmasa, o'sha idishdagi mahsulot alohida tahlil qilinadi. Ruxsat etilmaydigan nuqson bo'lsa, mahsulot brak qilinadi yoki navlarga ajratiladi.",
        },
        {
          t: "list",
          title: "Mahsulot brak qilinadi, agar:",
          items: [
            "bir sutka shamollatilganda ketmaydigan badbo'y yot hid bor yoki o'ziga xos hid yo'qolgan bo'lsa;",
            "zaharli o'simlik aralashmasi bo'lsa;",
            "begona o't, mineral moddalar, qush va hayvon chiqindilari ko'p bo'lsa;",
            "mahsulot mog'orlagan va chirigan bo'lsa;",
            "ombor zararkunandalari bilan zararlangan bo'lsa.",
          ],
        },
      ],
    },
    {
      title: "Ombor zararkunandalari",
      src: [11],
      blocks: [
        {
          t: "table",
          title: "Asosiy zararkunandalar",
          head: ["Zararkunanda", "Belgisi"],
          rows: [
            ["Un kanasi", "oq rangli"],
            ["Ombor uzuntumshug'i", "qo'ng'ir rangli"],
            ["Don qayroqchisi", "qo'ng'ir rangli"],
            ["Ombor kuyasi", "katta zarar keltiradi"],
          ],
        },
        {
          t: "table",
          title: "Zararlanish darajasi: mahsulot elanadi, elakdan o'tgan qism lupa bilan ko'riladi",
          head: ["Daraja", "Kana (elakdan o'tgan qismda)", "Uzun tumshuq (elakdan o'tgan qismda)"],
          rows: [
            ["1-daraja", "20 tagacha", "1–5 ta"],
            ["2-daraja", "20 tadan ortiq, lekin «kolonna» hosil qilmagan", "6–10 ta"],
            ["3-daraja", "juda ko'p, yurishga joy qolmagan", "10 tadan ko'p"],
          ],
        },
        {
          t: "list",
          title: "Zararlangan mahsulot bilan nima qilinadi?",
          items: [
            "1-daraja: dezinfeksiya qilingandan keyin ishlatib yuboriladi.",
            "2- va 3-daraja: tayyorlash oson mahsulot tashlab yuboriladi. Qimmatbaho va tayyorlash qiyin mahsulot tezda tozalanib, navlarga ajratilgandan keyin ishlatiladi.",
            "Dezinfeksiya nam usulda yoki gaz berib qilinadi. Kerosin, ohak emulsiyasi va natriy gidroksidning 10–15% li eritmalari ishlatiladi.",
          ],
        },
      ],
    },
    {
      title: "Normativ hujjatlar va namuna olish",
      src: [11],
      blocks: [
        {
          t: "table",
          title: "NTH turlari",
          head: ["Qisqartma", "Hujjat"],
          rows: [
            ["FS", "Farmakopeya maqolasi"],
            ["VFS", "Vaqtincha farmakopeya maqolasi"],
            ["GOST", "Davlat standarti"],
            ["OST", "Ayrim sohaga tegishli standart"],
          ],
        },
        {
          t: "p",
          text: "Mahsulot Davlat farmakopeyasiga kiritilgan bo'lsa, FS yoki VFS asos qilinadi. Aks holda GOST yoki OST bo'yicha qabul qilinadi va tovarovedcha tahlil o'tkaziladi. Mahsulot tibbiyotdan boshqa sohalarda ham ishlatilsa (masalan, qizilmiya), GOST qo'llanadi. Faqat tibbiyot uchun ishlatilsa, OST ham NTH bo'la oladi.",
        },
        {
          t: "flow",
          title: "O'rtacha namuna qanday olinadi?",
          steps: [
            { label: "Boshlang'ich namuna", sub: "Mahsulotning yuqori, o'rta va pastki qismidan namuna olinadi (namuna olish usuli)." },
            { label: "Kvadrat qilib yoyish", sub: "Boshlang'ich namuna tekis kartonga kvadrat shaklida yoyiladi." },
            { label: "Diagonal chizish", sub: "Ikki diagonal chiziq o'tkaziladi. Qarama-qarshi ikki uchburchakdagi mahsulot olinadi." },
            { label: "Arbitraj namunasi", sub: "Qolgan ikki uchburchakdagi mahsulot paketga solinib, muhrlanib, arbitraj uchun saqlanadi." },
            { label: "4 qismga bo'lish", sub: "Olingan o'rtacha namuna teng bo'lmagan 4 qismga bo'linadi." },
          ],
        },
        {
          t: "table",
          title: "O'rtacha namunaning 4 qismi nimaga ishlatiladi?",
          head: ["Qism", "Maqsad"],
          rows: [
            ["1-qism", "Chinligini aniqlash: makroskopik va mikroskopik tahlil"],
            ["2-qism", "Namlikni aniqlash"],
            ["3-qism", "Sifat va tozalik: tovarovedcha tahlil"],
            ["4-qism", "Umumiy kul va biologik faol moddaning miqdori yoki ta'sir kuchi"],
          ],
        },
      ],
    },
    {
      title: "Tovarovedcha tahlil, namlik va kul",
      src: [11],
      blocks: [
        {
          t: "list",
          title: "Tovarovedcha tahlil nimani aniqlaydi? (miqdoriy)",
          items: [
            "o'simlikning mahsulotga kirmaydigan a'zolari;",
            "qoraygan va sarg'aygan qismlar;",
            "maydalangan qismlar;",
            "hasharotlar bilan zararlanish darajasi;",
            "organik aralashmalar;",
            "mineral aralashmalar.",
          ],
        },
        {
          t: "p",
          text: "O'rtacha namuna maxsus elakda elanib, tortiladi. Elakdan o'tmay qolgan qism kartonga yoyilib, qoraygan, sarg'aygan bo'laklar, organik va mineral aralashmalar ajratiladi va tortiladi. Og'irlik bo'yicha foizi topilib, mahsulotni qabul qilish yoki qilmaslik haqida protokol tuziladi. Protokolda raqami, yili, mahsulot nomi, o'rinlar soni, har bir o'rin og'irligi, upakovka tekshiruvi natijasi, o'rtacha namuna og'irligi, zararlanish darajasi va aralashmalar uchun olingan namunalar og'irligi yoziladi.",
        },
        {
          t: "flow",
          title: "Namlikni aniqlash",
          steps: [
            { label: "Tortish", sub: "Analitik tarozida aniq tortilgan mahsulot doimiy og'irlikkacha quritilgan va tortilgan byuksga solinadi." },
            { label: "Quritish", sub: "100–105 °C da doimiy og'irlikkacha quritiladi." },
            { label: "Sovitish", sub: "Eksikatorda 30–50 daqiqa sovitilib, tortiladi." },
            { label: "Hisoblash", sub: "x = (a − b) · 100 / a. Bunda a: quritishdan oldingi og'irlik, b: quritishdan keyingi og'irlik." },
          ],
        },
        {
          t: "compare",
          title: "Umumiy kul va xlorid kislotada erimaydigan kul",
          a: {
            name: "Umumiy kul",
            points: [
              "mahsulot yuqori haroratda yoqilganda qoladi",
              "muflel pechda doimiy og'irlikkacha qizdiriladi",
              "yoqishni tezlatish uchun ammoniy nitrat qo'shish mumkin",
              "ko'pincha mahsulot qayerdan terilganiga bog'liq",
            ],
          },
          b: {
            name: "10% HCl da erimaydigan kul",
            points: [
              "umumiy kul 10% xlorid kislota bilan suv hammomida 10 daqiqa qizdiriladi",
              "kulsiz filtrdan o'tkaziladi, filtr qoldig'i bilan kuydiriladi",
              "silikat angidrid cho'kmada qoladi («o'lik kul»)",
              "yaxshi tozalanmagan, mineral aralashma ko'p mahsulotda ko'p bo'ladi",
            ],
          },
        },
      ],
    },
  ],

  5: [
    {
      title: "Monografiyalar: shilliq moddali mahsulotlar",
      src: [11],
      blocks: [
        {
          t: "mono",
          title: "Ma'ruza matnidagi o'simliklar",
          items: [
            {
              uz: "Gulxayri ildizi",
              latin: "Radices Althaeae",
              part: "ildiz",
              family: "Gulxayridoshlar",
              tarkib: "Taxminan 35% shilliq modda, 37% kraxmal, 2% gacha L-asparagin, 1,7% gacha moy, saxaroza, pektin.",
              use: "O'rab oluvchi, balg'am ko'chiruvchi, yallig'lanishga qarshi. Yuqori nafas yo'llari shamollaganda ishlatiladi.",
              prep: "Qaynatma (Decoctum Althaeae), suyuq va quruq ekstrakt, sharbat (Sirupus Althaeae). Turli yig'malar tarkibiga kiradi.",
            },
            {
              uz: "Ko'ka (oqqaldirmoq) bargi",
              latin: "Folia Farfarae",
              part: "barg",
              tarkib: "Achchiq glikozidlar, olma va vino kislotalar, vitamin C, karotinoidlar, flavonoidlar, 8–9% oshlovchi moddalar.",
              use: "Yumshatuvchi, balg'am ko'chiruvchi, dezinfeksiyalovchi va yallig'lanishga qarshi. Bronxit, laringit va o'pka kasalliklarida ishlatiladi.",
              prep: "Damlama, qaynatma (Decoctum foliorum Farfarae). Ko'krak kasalliklarida ishlatiladigan ter haydovchi yig'malar tarkibiga kiradi.",
            },
            {
              uz: "Katta zubturum bargi",
              latin: "Folia Plantaginis majoris",
              part: "barg",
              tarkib: "Asosiy modda shilliq moddalar. Shuningdek aukubin glikozidi, achchiq va oshlovchi moddalar, flavonoidlar, karotin, askorbin kislota, vitamin K.",
              use: "Me'da-ichak kasalliklarida (gastrit, enterit, enterokolit).",
              prep: "Damlama, yangi bargning shirasi, plantaglyutsid preparati. Yo'tal choy-yig'malari tarkibiga kiradi.",
              note: "Tibbiyotda katta zubturum bilan bir qatorda o'rta va lansetsimon zubturum ham ishlatiladi.",
            },
            {
              uz: "Jo'ka (lipa) guli",
              latin: "Flores Tiliae",
              part: "gul",
              tarkib: "Asosiy modda shilliq moddalar, taxminan 0,05% efir moyi.",
              use: "Ter haydovchi. Bakteritsid ta'siri tufayli og'iz chayqaladi.",
            },
            {
              uz: "Laminariya (dengiz karami)",
              latin: "Laminaria japonica, L. saccharina",
              part: "tallom",
              family: "Laminariyadoshlar",
              tarkib: "30% gacha laminarin, 21% mannit, 25% gacha algin kislota, karotin, vitamin B2, B12, C, 2,7–3% yod (yodning 40–90% i bog'langan holda).",
              use: "Surgi sifatida me'da ishini normallashtiradi. Raxit, ateroskleroz, bo'qoq (zob) davosi va oldini olishda, modda almashinuvini yaxshilashda ishlatiladi.",
            },
            {
              uz: "Zig'ir urug'i",
              latin: "Semen Lini",
              part: "urug'",
              family: "Zig'irdoshlar (Linaceae)",
              tarkib: "30–48% quriydigan moy, 5–12% shilliq modda, 18–33% oqsil, 12–26% uglevodlar, ferment, karotin.",
              use: "O'rab oluvchi, ich yumshatuvchi. Shilliq eritma uchun butun urug' issiq suvda (1:30) chayqatiladi.",
              prep: "Shilliq eritma (Mucilago seminis Lini), 15–20% qaynatma, urug' poroshogi (Farina Lini).",
            },
          ],
        },
        {
          t: "table",
          title: "Kraxmal olinadigan manbalar",
          head: ["Kraxmal", "Lotincha", "Manba o'simlik"],
          rows: [
            ["Kartoshka kraxmali", "Amylum Solani", "kartoshka (Solanum tuberosum) tuganagi"],
            ["Bug'doy kraxmali", "Amylum Tritici", "bug'doy (Triticum vulgare) doni"],
            ["Makkajo'xori kraxmali", "Amylum Maydis", "makkajo'xori (Zea mays) doni"],
            ["Guruch kraxmali", "Amylum Oryzae", "sholi (Oryza sativa) doni"],
          ],
        },
      ],
    },
  ],

  8: [
    {
      title: "Vitaminlarning o'simlikda hosil bo'lishi va to'planishi",
      src: [11],
      blocks: [
        {
          t: "p",
          text: "«Vitamin» so'zi lotincha vita (hayot) va amin so'zlaridan olingan. Dastlab barcha vitaminlar tarkibida amin guruhi bor deb o'ylangan, keyin bu fikr noto'g'ri ekani aniqlangan. Odam va hayvon organizmi vitaminlarni o'zi sintez qilmaydi, ular tashqaridan, asosan o'simlik mahsulotlari bilan tushadi.",
        },
        {
          t: "list",
          title: "Biosintez haqida",
          items: [
            "Vitamin C (askorbin kislota) olti uglerodli geksozalarning oksidlanishidan hosil bo'ladi.",
            "Vitamin R ta'siriga ega birikmalar (flavononlar, flavonlar, katexinlar) shimik kislota orqali hosil bo'ladi.",
            "Vitamin B1 fermentlar ishtirokida tiazol va pirimidinning birikishidan hosil bo'ladi.",
            "Vitaminlar biosintezi o'simlik o'sa boshlagan birinchi kundanoq boshlanadi, aminokislotalar ham bunda ishtirok etadi.",
          ],
        },
        {
          t: "table",
          title: "To'planishiga ta'sir qiluvchi omillar",
          head: ["Omil", "Ta'siri"],
          rows: [
            ["Joy", "Vitamin C shimoliy hududlar va tog'li joylarda o'sgan o'simliklarda janub va pastliklarga qaraganda ko'p. Vitamin B1 esa janubda o'sgan kuzgi bug'doyda ko'proq."],
            ["Yorug'lik", "Yorug'lik vitamin C sintezini oshiradi, qorong'ilik sekinlashtiradi."],
            ["Mikroelementlar", "Marganets va temir vitamin C miqdorini oshiradi."],
            ["O'g'it", "Tuproqda o'g'it ko'p bo'lsa, masalan, suli tarkibida pantoten kislota va vitamin H ko'payadi."],
            ["Rivojlanish fazasi", "Yer ustki qismida vitamin gullash davrida eng ko'p to'planadi."],
          ],
        },
        {
          t: "compare",
          title: "Vitaminlar erishiga ko'ra",
          a: { name: "Suvda eriydi", points: ["B1, B2, B6, PP", "C, P, U", "pantoten va folat kislotalar", "para-aminobenzoat kislota", "inozit"] },
          b: { name: "Yog'da eriydi", points: ["A", "D", "E", "K1"] },
        },
        {
          t: "note",
          kind: "muhim",
          text: "Ma'ruzada aytilishicha, vitaminlar kimyoviy tuzilishi bo'yicha 18 guruhga bo'linadi. Vitamin C ikki shaklda bo'ladi: askorbin kislota va degidroaskorbin kislota.",
        },
      ],
    },
    {
      title: "Askorbin kislotani aniqlash",
      src: [11],
      blocks: [
        {
          t: "p",
          text: "Mahsulotdagi vitaminlar asosan xromatografiya usulida aniqlanadi. Na'matak mevasidagi askorbin kislota silufol plastinkada xromatografiya qilinadi, karotin esa adsorbsion xromatografiya bilan aniqlanadi.",
        },
        {
          t: "flow",
          title: "Na'matak mevasida askorbin kislotaning miqdori (XI Davlat farmakopeyasi bo'yicha)",
          steps: [
            { label: "Tayyorlash", sub: "Tozalangan meva chinni hovonchaga solinadi, neytral shisha maydasi va 300 ml suv qo'shilib yaxshilab eziladi." },
            { label: "Tindirish", sub: "10 daqiqa qo'yib qo'yiladi, so'ng ajratma olinadi." },
            { label: "Titrlash", sub: "Askorbin kislotaning engil oksidlanish xususiyatiga asoslanadi. 2,6-dixlorfenolindofenolyat natriyning 0,001 n eritmasi bilan titrlanadi." },
            { label: "Hisoblash", sub: "Natija absolyut quruq mahsulotga nisbatan foizda ifodalanadi: titrlash hajmi, tuzatish faktori, ajratma hajmi, namuna og'irligi va namlik hisobga olinadi." },
          ],
        },
      ],
    },
    {
      title: "Monografiyalar: vitaminli va qon to'xtatuvchi o'simliklar",
      src: [11],
      blocks: [
        {
          t: "mono",
          title: "Ma'ruza matnidagi o'simliklar",
          items: [
            {
              uz: "Na'matak mevasi",
              latin: "Fructus Rosae (Rosa sp.)",
              part: "meva",
              family: "Ra'noguldoshlar",
              tarkib: "4–6%, ba'zan 18% gacha vitamin C, vitamin B2, K, P, 12–18 mg% karotin, taxminan 18% qand, 4,5% oshlovchi moddalar, limon va olma kislotalari, pektin.",
              use: "Avitaminozda. Urug'idan olingan yog' kuygan teri va rentgen nuridan kuygan joylarni davolashda ishlatiladi.",
              prep: "Askorbin kislota (poroshok, tabletka, ampula), mevadan damlama, ekstrakt, sharbat. Karotolin tarkibiga kiradi.",
              note: "Itburun kabi turlarda vitamin C kam (0,2–2,2%). Ulardan jigar kasalligida ishlatiladigan xolosas preparati tayyorlanadi, urug'i siydik haydovchi.",
            },
            {
              uz: "Qora smorodina bargi va mevasi",
              latin: "Folia et fructus Ribis nigri",
              part: "barg, meva",
              family: "Grossulariaceae",
              tarkib: "Bargda 400 mg% gacha, mevada 568 mg% gacha vitamin C. Mevada taxminan 3 mg% karotin.",
              use: "Avitaminozda. Mevasi terlatuvchi, siydik haydovchi va ich ketishiga qarshi. Bargi bod kasalligida ter haydovchi.",
              prep: "Damlamalar (Infusum foliorum Ribis nigri, Infusum baccarum Ribis nigri), vitaminli choylar.",
            },
            {
              uz: "Chakanda mevasi va moyi",
              latin: "Fructus et oleum Hippophaes (Hippophae rhamnoides)",
              part: "meva, moy",
              family: "Jiydadoshlar",
              use: "Moyi og'riq qoldiruvchi va yarani tez bitiruvchi. Nur kasalligidan shikastlangan teri yaralari, qizilo'ngach kuyishi, me'da yarasi va ginekologik kasalliklarda ishlatiladi.",
              prep: "Chakanda moyi (Oleum Hippophaes).",
            },
            {
              uz: "Tirnoqgul guli",
              latin: "Flores Calendulae (Calendula officinalis)",
              part: "gul",
              family: "Astradoshlar",
              use: "Turli yaralar, stomatit, angina va tomoq kasalliklarida.",
              prep: "Damlama, nastoyka, tabletka va surtma dori.",
            },
            {
              uz: "Gazanda bargi",
              latin: "Folia Urticae (Urtica dioica)",
              part: "barg",
              family: "Gazandadoshlar",
              use: "Ichki a'zolardan qon ketishini to'xtatishda.",
              prep: "Damlama (Infusum foliorum Urticae), suyuq ekstrakt.",
            },
            {
              uz: "Makkajo'xori tugunchasi",
              latin: "Styli cum stigmatis Zeae maydis (Zea mays)",
              part: "tugunchasi va ustunchalari",
              family: "Boshoqdoshlar",
              tarkib: "Vitamin K1, askorbin va pantogen kislotalar, 2,5% yog', 0,12% efir moyi.",
              use: "O't haydovchi (xoletsistit, xolangit, gepatit), siydik haydovchi (buyrak va qovuq toshi) va qon to'xtatuvchi.",
              prep: "Suyuq ekstrakt, damlama.",
            },
            {
              uz: "Bodrezak (kalina) po'stlog'i va mevasi",
              latin: "Cortex et fructus Viburni (Viburnum opulus)",
              part: "po'stloq, meva",
              family: "Shilvidoshlar",
              tarkib: "70–80 mg% vitamin C, 28–31 mg% vitamin K1, 21 mg% karotin.",
              use: "Akusherlik-ginekologiyada qon to'xtatuvchi va og'riq qoldiruvchi.",
              prep: "Suyuq ekstrakt, damlama. Mevasi ayrim vitaminli choylar tarkibiga kiradi.",
            },
            {
              uz: "Bo'zulang guli",
              latin: "Flores Lagochili (Lagochilus inebrians)",
              part: "gul",
              family: "Yasnotkadoshlar (Lamiaceae)",
              tarkib: "Vitamin K, 4 atomli diterpen spirt lagoxilin (0,6–1,97%), organik kislotalar, oshlovchi moddalar.",
              use: "Bachadon, o'pka, burun va gemorroidal qon ketishini to'xtatishda, gemofiliyada.",
              prep: "Damlama, nastoyka, qaynatma.",
            },
            {
              uz: "Jag'-jag' yer ustki qismi",
              latin: "Herba Bursae pastoris (Capsella bursa-pastoris)",
              part: "o't",
              family: "Karamdoshlar",
              tarkib: "Vitamin C va K, organik kislotalar.",
              use: "Akusherlik-ginekologiyada qon to'xtatuvchi.",
              prep: "Damlama, suyuq ekstrakt.",
            },
          ],
        },
      ],
    },
  ],

  11: [
    {
      title: "Monografiyalar: moylar, yog'lar va mumlar",
      src: [11],
      blocks: [
        {
          t: "mono",
          title: "O'simlik moylari",
          items: [
            {
              uz: "Kanakunjut moyi",
              latin: "Oleum Ricini (Ricinus communis)",
              part: "urug'dan olinadi",
              family: "Sutlamadoshlar",
              tarkib: "Urug'ida 40–56% qurimaydigan moy, 14–17% oqsil, 0,1–1% ritsinin alkaloidi.",
              use: "Surgi dori. Ginekologiyada, teri kasalliklarida (leyshmanioz), sochni o'stirishga yordam beradi.",
              prep: "Kanakunjut moyi, emulsiyasi, undetsilen mazi, Vishnevskiy mazi. Texnikada motorlarni moylashda ishlatiladi.",
            },
            {
              uz: "Bodom urug'i va moyi",
              latin: "Semina et oleum Amygdalarum (Amygdalus communis)",
              part: "urug'",
              family: "Ra'noguldoshlar",
              tarkib: "45–62% moy, vitamin B2, 20% oqsil, 2–3% qand, emulsin fermenti. Achchiq bodom urug'ida 2,2–3,5% amigdalin glikozidi bor. Moy sovuq presslash bilan olinadi.",
              use: "Urug'dan tayyorlangan emulsiya me'da va ichak og'rig'ini qoldiradi. Moyi ichni yumshatadi, kamforani eritish va maz tayyorlashda ishlatiladi.",
            },
            {
              uz: "Shaftoli (va o'rik) moyi",
              latin: "Oleum Persicorum",
              part: "danakdan olinadi",
              family: "Ra'noguldoshlar",
              tarkib: "Shaftoli urug'ida 55%, o'rikda 30–50% moy. Emulsin fermenti bor, shaftoli danagida amigdalin bodomnikidan ko'p.",
              use: "Bodom moyi kabi ishlatiladi.",
            },
            {
              uz: "Zaytun moyi",
              latin: "Oleum Olivarum (Olea europaea)",
              part: "meva",
              family: "Zaytundoshlar",
              tarkib: "Mevaning yumshoq qismida 70%, urug'ida 30% moy.",
              use: "Emulsiyasi buyrak, o't va qovuq toshi kasalliklarida ichiladi. Maz tayyorlashda va erituvchi sifatida ishlatiladi.",
            },
            {
              uz: "Kungaboqar moyi",
              latin: "Oleum Helianthi (Helianthus annuus)",
              part: "urug'",
              family: "Astradoshlar",
              tarkib: "Urug'ida 35% moy, 27% uglevodlar, 13–20% oqsil, 2% fitin, 2% xlorogen kislota.",
            },
            {
              uz: "Zig'ir moyi",
              latin: "Oleum Lini (Linum usitatissimum)",
              part: "urug'",
              family: "Zig'irdoshlar",
              use: "Suyuq maz (Linimentum calcareum) va tibbiyot sovuni tayyorlanadi.",
            },
            {
              uz: "Paxta moyi",
              latin: "Oleum Gossypii (Gossypium sp.)",
              part: "urug'",
              family: "Gulxayridoshlar",
              tarkib: "Paxta tolasi 95% dan ko'p toza sellyuloza. Urug'ida 40% moy va gossipol (zaharli fenol birikma). Ildiz po'stlog'ida vitamin K va C bor.",
            },
            {
              uz: "Makkajo'xori moyi",
              latin: "Oleum Maydis (Zea mays)",
              part: "murtak",
              family: "Boshoqdoshlar",
              use: "Aterosklerozning oldini olishda ishlatiladi.",
            },
          ],
        },
        {
          t: "mono",
          title: "Hayvondan olinadigan lipidlar",
          items: [
            {
              uz: "Baliq moyi",
              latin: "Oleum Jecoris Aselli",
              part: "jigar moyi",
              family: "Hayvon mahsuloti",
              tarkib: "Moyning qimmati vitaminlarda: tabiiy moyda 350 ME vitamin A va 60–85 ME vitamin D. Boyitilgan moyda 500 ME vitamin A, 150–200 ME vitamin D.",
              use: "Raxit, skrofula (shirincha), limfa bezlari sili va yaralarni davolashda.",
            },
            {
              uz: "Asalari mumi",
              latin: "Cera",
              part: "mum",
              family: "Hayvon mahsuloti",
              tarkib: "Mumni ishchi asalarining qorin pastki tomonidagi bezlar ishlab chiqaradi. Xloroform, skipidar va moylarda to'la eriydi.",
              use: "Mazlar va malhamlar tayyorlashda ishlatiladi.",
              note: "Olish: asali olingan in maxsus idishda suvda qaynatiladi.",
            },
            {
              uz: "Spermatset (kashalot yog'i)",
              latin: "Cetaceum",
              part: "yog'",
              family: "Hayvon mahsuloti",
              tarkib: "Yaltiroq oq modda, okeanda yashaydigan kashalotning bosh va umurtqa suyaklari bo'shlig'idagi yarim suyuq yog'idan sovitilganda ajraladi. Asosan palmitin kislotaning setil spirti bilan efiridan iborat.",
              use: "Ayrim emulsiya va mazlar tarkibiga kiradi.",
            },
            {
              uz: "Lanolin",
              latin: "Lanolinum (Adeps Lanae)",
              part: "jun yog'i",
              family: "Hayvon mahsuloti",
              tarkib: "Qo'ng'ir-sariq, yog'simon yumshoq massa, o'ziga xos hidli. Suvda erimaydi, spirtda qisman eriydi, efir, xloroform, aseton va benzinda yaxshi eriydi.",
              note: "Suvsiz lanolin: aseton yoki benzinda eritilib, filtrlanib, erituvchi haydaladi. Hidini ketkazish uchun KMnO4 yoki aktivlangan ko'mir ishlatiladi.",
            },
          ],
        },
      ],
    },
  ],
};
