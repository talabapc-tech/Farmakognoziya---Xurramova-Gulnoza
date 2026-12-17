import type { Question } from "../data";

/** Kurs materiallari (ma'ruza matnlari) asosida qo'shilgan test savollari. Kalit: mavzu raqami. */
export const materialsQuiz: Record<number, Question[]> = {
  1: [
    { q: "Ma'ruza matniga ko'ra, Ibn Sinoning «Al-Qonun» asari necha tomdan iborat?", options: ["3 tom", "5 tom", "7 tom", "10 tom"], answer: 1, explain: "«Al-Qonun» 5 tomli asar, 1020-yilda bosilgan." },
    { q: "Dioskoridning «Materia medica» kitobi Yevropa olimlari uchun qaysi asrgacha qo'llanma bo'lgan?", options: ["V asrgacha", "X asrgacha", "XVI asrgacha", "XX asrgacha"], answer: 2, explain: "Kitob lotin tiliga tarjima qilingan va XVI asrgacha ishlatilgan." },
    { q: "Dorivor mahsulotni tayyorlash bosqichlarining to'g'ri tartibini ko'rsating.", options: ["Quritish, yig'ish, qadoqlash", "Yig'ish, quritish, standart holatga keltirish, qadoqlash", "Qadoqlash, yig'ish, quritish", "Yig'ish, qadoqlash, quritish"], answer: 1, explain: "Tayyorlash uyushtiriladi, so'ng yig'iladi, quritiladi, standart holatga keltiriladi va qadoqlanadi." },
  ],
  2: [
    { q: "GOST 6076-51 bo'yicha partiyada 5 tagacha o'rin bo'lsa nechtasi ochiladi?", options: ["Bitta", "Yarmi", "Hammasi", "Hech biri"], answer: 2, explain: "5 tagacha o'rin bo'lsa hammasi ochiladi." },
    { q: "Namlikni aniqlashda mahsulot qanday haroratda doimiy og'irlikkacha quritiladi?", options: ["30–40 °C", "60–70 °C", "100–105 °C", "200 °C"], answer: 2, explain: "Quritish 100–105 °C da, so'ng eksikatorda sovitiladi." },
    { q: "O'rtacha namuna necha qismga bo'linadi?", options: ["2", "3", "4", "10"], answer: 2, explain: "Chinligi, namlik, tovarovedcha tahlil va kul/faol modda uchun 4 qismga bo'linadi." },
    { q: "Kana bilan zararlanishning 1-darajasida elakdan o'tgan qismda nechtagacha kana bo'ladi?", options: ["5 tagacha", "20 tagacha", "100 tagacha", "Cheksiz"], answer: 1, explain: "20 tagacha bo'lsa 1-daraja, dezinfeksiyadan keyin ishlatiladi." },
  ],
  5: [
    { q: "Gulxayri ildizida taxminan necha foiz shilliq modda bor?", options: ["3%", "15%", "35%", "80%"], answer: 2, explain: "Taxminan 35% shilliq modda va 37% kraxmal." },
    { q: "Qaysi mahsulot yod bilan boy (2,7–3%)?", options: ["Zig'ir urug'i", "Laminariya", "Jo'ka guli", "Ko'ka bargi"], answer: 1, explain: "Dengiz karami (laminariya) yod saqlaydi, bo'qoq oldini olishda ishlatiladi." },
    { q: "Zig'ir urug'idan shilliq eritma qanday nisbatda tayyorlanadi?", options: ["1:3", "1:30", "1:300", "1:3000"], answer: 1, explain: "Butun urug' issiq suvda 1:30 nisbatda chayqatiladi." },
  ],
  8: [
    { q: "Vitaminlardan qaysi biri yog'da eriydi?", options: ["C", "B1", "A", "PP"], answer: 2, explain: "A, D, E va K yog'da eriydigan vitaminlar." },
    { q: "Na'matak mevasida askorbin kislotani aniqlashda qaysi eritma bilan titrlanadi?", options: ["KMnO4", "2,6-dixlorfenolindofenolyat natriy", "NaOH", "AgNO3"], answer: 1, explain: "XI DF bo'yicha 0,001 n 2,6-dixlorfenolindofenolyat natriy ishlatiladi." },
    { q: "Qaysi o'simlik gulidagi lagoxilin qon to'xtatuvchi ta'sir ko'rsatadi?", options: ["Bo'zulang (Lagochilus)", "Gazanda", "Tirnoqgul", "Bodrezak"], answer: 0, explain: "Bo'zulang guli bachadon, o'pka va burun qon ketishini to'xtatadi." },
  ],
  11: [
    { q: "Kanakunjut urug'ida qurimaydigan moy miqdori taxminan qancha?", options: ["5–10%", "10–20%", "40–56%", "90%"], answer: 2, explain: "Urug'da 40–56% qurimaydigan moy bor." },
    { q: "Baliq moyining qadri qaysi vitaminlar bilan bog'liq?", options: ["A va D", "B12 va C", "K va PP", "E va H"], answer: 0, explain: "Tabiiy baliq moyida vitamin A va D bor, raxitda ishlatiladi." },
    { q: "Lanolin (Adeps Lanae) qaysi manbadan olinadi?", options: ["Jun yog'idan", "Baliq jigaridan", "Asalari uyasidan", "Kashalot boshidan"], answer: 0, explain: "Lanolin jun yog'i; suvsiz lanolin aseton yoki benzin yordamida tayyorlanadi." },
  ],
  14: [
    { q: "Kashnich efir moyida qaysi modda ko'p (60–80%)?", options: ["Mentol", "Linalool", "Anetol", "Sineol"], answer: 1, explain: "Kashnich moyining asosi linalool." },
    { q: "Arpabodiyon efir moyining asosiy qismi qaysi modda?", options: ["Anetol", "Timol", "Karvon", "Eugenol"], answer: 0, explain: "Moyning 80–90% i anetol." },
    { q: "Efir moyini o'simlik hidini yo'qotmasdan yog'ga yutdirib olish usuli qanday ataladi?", options: ["Anfleraj", "Titrlash", "Sublimatsiya", "Rektifikatsiya"], answer: 0, explain: "Anfleraj: efir moyi qattiq yog'ga yutiladi." },
    { q: "Qaysi mahsulot labguldoshlarga (Lamiaceae) kiradi?", options: ["Kashnich", "Arpabodiyon", "Qalampir yalpiz", "Moychechak"], answer: 2, explain: "Yalpiz, marmarak, tog'jambul va tog'rayxon labguldoshlar." },
  ],
  17: [
    { q: "Vagner reaktivi tarkibi qaysi?", options: ["I2 + KI", "HgI2 + KI", "BiI3 + KI", "Fosformolibden kislota"], answer: 0, explain: "Vagner va Byushar reaktivlari yod va kaliy yodiddan iborat." },
    { q: "Dragendorf reaktivi alkaloidlar bilan qanday cho'kma beradi?", options: ["Oq", "Yashil", "To'q sariq yoki g'isht-qizil", "Ko'k"], answer: 2, explain: "Dragendorf reaktivi (BiI3 + KI) to'q sariq yoki g'isht-qizil cho'kma beradi." },
    { q: "Chilibuxa (kuchala) urug'ida qaysi alkaloidlar bor?", options: ["Atropin va skopolamin", "Strixnin va brutsin", "Efedrin", "Kofein va teobromin"], answer: 1, explain: "2–3% alkaloid: strixnin va brutsin." },
    { q: "Efedrin qaysi o'simlikdan olinadi?", options: ["Belladonna", "Efedra", "Mingdevona", "Isiriq"], answer: 1, explain: "Tog' efedrasi yer ustki qismida efedrin asosiy alkaloid." },
  ],
  20: [
    { q: "Xantal urug'idagi tioglikozid qaysi?", options: ["Amigdalin", "Sinigrin", "Rutin", "Arbutin"], answer: 1, explain: "Sinigrin mirozin ta'sirida allilizotiotsianat (xantal efir moyi) hosil qiladi." },
    { q: "Achchiq bodom urug'ida qaysi glikozid bor?", options: ["Amigdalin", "Sinigrin", "Digitoksin", "Frangulin"], answer: 0, explain: "Amigdalin sianogen glikozid." },
  ],
  23: [
    { q: "Qoqi ildizida qaysi polisaxarid 24% gacha bo'ladi?", options: ["Inulin", "Kraxmal", "Pektin", "Sellyuloza"], answer: 0, explain: "Qoqi ildizi achchiq glikozidlar va inulin saqlaydi." },
    { q: "Uchbarg bargida qaysi guruh moddalar ishtahani ochadi?", options: ["Antratsen unumlari", "Achchiq glikozidlar", "Saponinlar", "Alkaloidlar"], answer: 1, explain: "Meniantin va boshqa achchiq glikozidlar." },
  ],
  25: [
    { q: "Adonis preparatlarining qulaylik tomoni nima?", options: ["Kumulyativ xossasi yo'q", "Mazasi shirin", "Arzon", "Tez eriydi"], answer: 0, explain: "Adonis preparatlari kumulyativ emas, shuning uchun surunkali yetishmovchilikda qulay." },
    { q: "Korglikon qaysi o'simlikdan olinadi?", options: ["Strofant", "May marvaridgul", "Adonis", "Sertuk angishvonagul"], answer: 1, explain: "Korglikon marvaridgul barglaridagi glikozidlar yig'indisi." },
    { q: "Strofant urug'ida qaysi glikozid bor?", options: ["Rutin", "K-strofantozid", "Sinigrin", "Arbutin"], answer: 1, explain: "Strofant K-strofantozid va simarin saqlaydi." },
  ],
  29: [
    { q: "Qizilmiya ildizidagi glitserrizin qanddan necha marta shirin?", options: ["Taxminan 4 marta", "Taxminan 40 marta", "Taxminan 400 marta", "Shirin emas"], answer: 1, explain: "Glitserrizin qanddan taxminan 40 marta shirin." },
    { q: "Yams (Dioscorea) saponinining aglikoni qaysi?", options: ["Diosgenin", "Oleanol kislota", "Glitseretin", "Arbutin"], answer: 0, explain: "Diostsin gidrolizlanganda glyukoza, ramnoza va diosgenin hosil bo'ladi." },
  ],
  32: [
    { q: "Toloknyanka bargida taxminan qancha arbutin bor?", options: ["0,1%", "8%", "50%", "90%"], answer: 1, explain: "Taxminan 8%, ba'zan 16–25% gacha." },
    { q: "Erkak paparotnik ildizpoyasi qanday maqsadda ishlatiladi?", options: ["Lentasimon gijjalarni haydash", "Qon bosimini tushirish", "Yo'tal", "Ich ketishi"], answer: 0, explain: "Filitsin gijja haydovchi; preparatdan keyin ich suradigan tuz ichiladi." },
  ],
  38: [
    { q: "Frangula po'stlog'i qanday holda ishlatiladi?", options: ["Yangi terilganda", "Bir yil saqlangandan yoki qizdirilgandan keyin", "Faqat yangi", "Faqat muzlatilgan"], answer: 1, explain: "Yangi mahsulotdagi qaytarilgan antratsen unumi organizmga yomon ta'sir etadi." },
    { q: "Rovoch ildizining kam dozasi (0,05–0,2 g) qanday ta'sir qiladi?", options: ["Ichni qotiradi", "Surgi", "Qusdiradi", "Uyquni keltiradi"], answer: 0, explain: "Tanoglikozidlar ta'sirida ichni qotiradi; ko'p dozada surgi." },
    { q: "Sano barg damlamasidagi smolalar nima uchun cho'ktirib olinadi?", options: ["Qorin og'rig'ini oldini olish uchun", "Rangini yaxshilash uchun", "Hidini kuchaytirish uchun", "Eritish uchun"], answer: 0, explain: "Smolalar qorinni og'ritadi." },
  ],
  41: [
    { q: "Rutin olish uchun asosiy xom ashyo qaysi?", options: ["Yapon sofora", "Qushtaron", "Moychechak", "Zig'ir"], answer: 0, explain: "Sofora gulida rutin 0,3–4,4%." },
    { q: "Dala qirqbo'g'imida qaysi modda 25% gacha bo'ladi?", options: ["Silikat kislota", "Arbutin", "Sinigrin", "Efedrin"], answer: 0, explain: "Suvda eriydigan silikat kislotalar 25% gacha." },
    { q: "Flamin preparati qaysi o'simlikdan olinadi?", options: ["Qumloq bo'znoch", "Dastarbosh", "Qoraqiz", "Qushtaron"], answer: 0, explain: "Flamin bo'znoch flavonoidlari yig'indisi, o't haydovchi." },
  ],
  44: [
    { q: "Gallalar qanday hosil bo'ladi?", options: ["Hasharot o'simlikni teshib tuxum qo'yishidan", "Zamburug' kasalligidan", "Sovuqdan", "Urug'dan o'sib"], answer: 0, explain: "Jarohatlangan joyda oshlovchi moddalar to'planadi." },
    { q: "Xitoy gallasida taxminan qancha tanin bor?", options: ["5–10%", "20%", "50–80%", "100%"], answer: 2, explain: "Xitoy gallasida 50–80% gacha tanin bo'ladi." },
  ],
  45: [
    { q: "Temir-ammoniyli achchiq bilan pirogallol tipidagi tanidlar qanday rang beradi?", options: ["Qora-ko'k", "Qora-yashil", "Qizil", "Rangsiz"], answer: 0, explain: "Pirogallol: qora-ko'k, pirokatexin: qora-yashil." },
    { q: "Tanidlar miqdori XI DF bo'yicha qaysi oksidlovchi bilan aniqlanadi?", options: ["KMnO4", "H2O2", "NaOH", "FeCl3"], answer: 0, explain: "Levental–Kursanov usuli, indikator indigosulfon kislota." },
    { q: "Eman po'stlog'i qaysi turdagi oshlovchi moddalarga boy?", options: ["Pirogallol tipidagi", "Antratsen", "Alkaloid", "Efir moyi"], answer: 0, explain: "Eman po'stlog'ida 7–20% pirogallol tipidagi oshlovchi moddalar." },
  ],
  48: [
    { q: "Zulukdagi qon ivishiga to'sqinlik qiluvchi ferment qaysi?", options: ["Girudin", "Amilaza", "Emulsin", "Mirozin"], answer: 0, explain: "Zuluk girudin chiqaradi." },
    { q: "Zuluklar bilan davolash qanday ataladi?", options: ["Bdelloterapiya", "Apiterapiya", "Fitoterapiya", "Aromaterapiya"], answer: 0, explain: "Bdella: zuluk, terapiya: davolash." },
    { q: "Chaga (qayin zamburug'i) qaysi turga mansub?", options: ["Inonotus obliquus", "Claviceps purpurea", "Aloe vera", "Rubus idaeus"], answer: 0, explain: "Qiyshiq inonotus (Inonotus obliquus), fungus betulinus." },
  ],
  49: [
    { q: "Propolis tarkibida smola va balzam necha foiz?", options: ["5%", "25%", "55%", "95%"], answer: 2, explain: "55% smola va balzam, 30% gacha gul changi." },
    { q: "Ona ari sutidan tayyorlangan preparat qaysi?", options: ["Apilak", "Propolisozid", "Befungin", "Pertussin"], answer: 0, explain: "Apilak tabletka yoki poroshok." },
  ],
};
