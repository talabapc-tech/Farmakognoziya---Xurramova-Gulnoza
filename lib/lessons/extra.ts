import type { Question } from "../data";

/** Har darsga qo'shimcha savollar (dars ichida va umumiy testda ko'rinadi). Kalit: mavzu raqami. */
export const extraQuiz: Record<number, Question[]> = {
  1: [
    { q: "Yovvoyi zaxiradan yer ustki a'zolarning taxminan qancha qismi yig'ib olinadi?", options: ["Taxminan 1/3", "Taxminan 2/3", "Hammasi", "1/20"], answer: 0, explain: "Qolgan zaxira o'simlik tiklanishi uchun qoldiriladi." },
    { q: "Meva va urug' qachon yig'iladi?", options: ["Kurtak yorilganda", "To'liq pishganda", "Gullash boshida", "Qor erishida"], answer: 1, explain: "Meva va urug'da faol moddalar to'liq pishganda ko'p bo'ladi." },
  ],
  2: [
    { q: "Mayda mahsulotdan mikroskop uchun nechta bir xil bo'lak tayyorlanadi?", options: ["2–3", "10–12", "25–30", "100 dan ko'p"], answer: 2, explain: "Manbada 25–30 ta bo'lak ko'rsatilgan." },
    { q: "Tahlildagi \"tozalik\" nimani bildiradi?", options: ["Mahsulotda begona aralashma yo'qligini", "Mahsulot rangini", "Narxini", "Qadog'ini"], answer: 0, explain: "Chinlik, tozalik va sifat: uch alohida savol." },
  ],
  5: [
    { q: "Gulxayri ildizidan damlama qanday suvda tayyorlanadi?", options: ["Qaynoq", "Sovuq", "Muzli", "Tuzli"], answer: 1, explain: "Issiq suv kraxmalni ko'p chiqarib, shilliq sifatini pasaytiradi." },
    { q: "Laminariyada qaysi element ko'p bo'ladi?", options: ["Yod", "Temir", "Mis", "Kaliy permanganat"], answer: 0, explain: "Yod taxminan 2,7–3%." },
  ],
  8: [
    { q: "Singa (tsinga) qaysi vitamin yetishmasligidan kelib chiqadi?", options: ["A", "C", "D", "K"], answer: 1, explain: "C vitamini biriktiruvchi to'qima uchun kerak." },
    { q: "Chakanda mevasi qaysi moddalarga boy?", options: ["Karotin, C va E vitamini", "Faqat kraxmal", "Alkaloidlar", "Antraxinonlar"], answer: 0, explain: "Chakanda karotin, C va E vitamini saqlaydi." },
  ],
  11: [
    { q: "Ritsin zaharli oqsili qaysi o'simlik urug'ida bor?", options: ["Zig'ir", "Kanakunjut", "Kungaboqar", "Bodom"], answer: 1, explain: "Kanakunjut urug'ini iste'mol qilish xavfli." },
    { q: "Yog'ning ishqor bilan gidrolizi qanday ataladi?", options: ["Sovunlanish", "Bijg'ish", "Kristallanish", "Cho'kish"], answer: 0, explain: "Yog' kislotalarning tuzlari, ya'ni sovun hosil bo'ladi." },
  ],
  14: [
    { q: "Izopren birligi nechta uglerod atomidan iborat?", options: ["3", "5", "10", "15"], answer: 1, explain: "Terpenoidlar besh uglerodli izoprendan tuzilgan." },
    { q: "Efir moyi laboratoriyada qanday usul bilan olinadi?", options: ["Suv bug'i bilan haydash", "Qaynatib quritish", "Muzlatish", "Tuzlash"], answer: 0, explain: "Bug' bilan birga efir moyi ham uchadi, keyin sovutilib ajratiladi." },
  ],
  17: [
    { q: "Alkaloidlar taxminan yuqori o'simlik oilalarining necha foizida uchraydi?", options: ["4%", "40%", "80%", "100%"], answer: 1, explain: "Manbada taxminan 40% deb ko'rsatilgan." },
    { q: "Alkaloidlar qaysi kislotali ajratmada tekshiriladi?", options: ["2% sirka kislota", "Konsentrlangan H₂SO₄", "Tuz kislotaning 36% eritmasi", "Limon sharbati"], answer: 0, explain: "2% sirka kislotali suvli ajratma ishlatiladi." },
  ],
  20: [
    { q: "Glikozidning shakar qismi nima deyiladi?", options: ["Aglikon", "Glikon", "Genin", "Alkaloid"], answer: 1, explain: "Shakarsiz qismi aglikon (genin)." },
    { q: "Tioglikozidlarda shakar qaysi atom orqali bog'langan?", options: ["Kislorod", "Oltingugurt", "Azot", "Uglerod"], answer: 1, explain: "Shuning uchun ular S-glikozidlar deyiladi." },
  ],
  23: [
    { q: "Uchbarg (Menyanthes) qaysi qismi dori xom ashyosi?", options: ["Barg", "Ildiz", "Po'stloq", "Urug'"], answer: 0, explain: "Uchbarg bargi ishtaha ochuvchi achchiq dori." },
    { q: "Achchiq moddalar ishtahani qanday ochadi?", options: ["Ta'm orqali refleks bilan so'lak va oshqozon shirasini ko'paytirib", "Qonni suyultirib", "Yurakni tezlashtirib", "Siydikni ko'paytirib"], answer: 0, explain: "Refleks orqali hazm shiralari ajraladi." },
  ],
  25: [
    { q: "Kardenolidlarda lakton halqa necha a'zoli?", options: ["4", "5", "6", "7"], answer: 1, explain: "Bufadienolidlarda halqa 6 a'zoli." },
    { q: "Yurak glikozidlarining asosiy xavfi nima?", options: ["Terapevtik va zaharli doza yaqin, to'planishi mumkin", "Mazasi yomon", "Tez buziladi", "Qimmat"], answer: 0, explain: "Faqat vrach nazoratida ishlatiladi." },
  ],
  29: [
    { q: "Saponin so'zi qaysi lotincha so'zdan olingan?", options: ["sapo (sovun)", "sal (tuz)", "sanguis (qon)", "saccharum (shakar)"], answer: 0, explain: "Sovunga o'xshash ko'pik hosil qilgani uchun." },
    { q: "Jenshenning lotincha nomi qaysi?", options: ["Panax ginseng", "Glycyrrhiza glabra", "Atropa belladonna", "Digitalis purpurea"], answer: 0, explain: "Qizilmiya esa Glycyrrhiza glabra." },
  ],
  32: [
    { q: "Toloknyankaning lotincha nomi qaysi?", options: ["Arctostaphylos uva-ursi", "Vaccinium myrtillus", "Rubus idaeus", "Urtica dioica"], answer: 0, explain: "Brusnika esa Vaccinium vitis-idaea." },
    { q: "Arbutin gidrolizida glyukoza bilan birga nima hosil bo'ladi?", options: ["Gidroxinon", "Mentol", "Kofein", "Amigdalin"], answer: 0, explain: "Gidroxinon siydik yo'llarida antiseptik." },
  ],
  35: [
    { q: "Furokumarinlar qaysi kasallik davosida UV nur bilan birga ishlatiladi?", options: ["Vitiligo", "Gipertoniya", "Astma", "Qandli diabet"], answer: 0, explain: "Teri pigmentatsiyasi buzilishida." },
    { q: "Kumarinlar UV nurda qanday nur chiqaradi?", options: ["Ko'k yoki yashil", "Qizil", "Hech qanday", "Sariq-to'q"], answer: 0, explain: "Bu lyuminessensiya deyiladi." },
  ],
  38: [
    { q: "Borntreger reaksiyasi qaysi reaktiv bilan o'tkaziladi?", options: ["Ishqor (KOH)", "Konsentrlangan H₂SO₄", "Lyugol", "Sudan III"], answer: 0, explain: "Ishqor ta'sirida qizil-pushti rang paydo bo'ladi." },
    { q: "Tangut rovochi kichik dozada qanday ta'sir qiladi?", options: ["Qabul qiluvchi", "Surgi", "Qusdiruvchi", "Uxlatuvchi"], answer: 0, explain: "Katta dozada esa surgi ta'sir beradi." },
  ],
  41: [
    { q: "Sianidin (Shinoda) sinovida qaysi metall ishlatiladi?", options: ["Magniy", "Mis", "Temir", "Kumush"], answer: 0, explain: "Magniy va konsentrlangan HCl qo'shiladi." },
    { q: "Dala qirqbo'g'imi qanday ta'sir qiladi?", options: ["Siydik haydovchi", "Surgi", "Uyqu keltiruvchi", "Isitma tushiruvchi"], answer: 0, explain: "Equisetum arvense o'ti siydik haydovchi." },
  ],
  44: [
    { q: "Xitoy gallasida tanin taxminan qancha bo'ladi?", options: ["50–80%", "1–2%", "5%", "0,1%"], answer: 0, explain: "Gallalar eng boy tanin manbai." },
    { q: "Levental–Kursanov usuli nimani aniqlaydi?", options: ["Tanin miqdorini", "Alkaloidni", "Efir moyini", "Namlikni"], answer: 0, explain: "Permanganatometriya usuli." },
  ],
  45: [
    { q: "Kondensirlangan tanidlar temir tuzi bilan qanday rang beradi?", options: ["Qora-yashil", "Qora-ko'k", "Qizil", "Rangsiz"], answer: 0, explain: "Gidrolizlanuvchilar qora-ko'k rang beradi." },
    { q: "Tanidlar qaysi erituvchida eriydi?", options: ["Suv va spirt", "Faqat efir", "Faqat xloroform", "Hech birida"], answer: 0, explain: "Efir va xloroformda erimaydi." },
  ],
  48: [
    { q: "Levzeyadan qaysi preparat olinadi?", options: ["Ekdisten", "Atropin", "Mentol", "Arbutin"], answer: 0, explain: "Ekdisten fitoekdizonlar asosidagi tonik." },
    { q: "Maymunjon mevasi qanday dori sifatida ishlatiladi?", options: ["Terlatuvchi va sirop sifatida", "Surgi", "Uxlatuvchi", "Qusdiruvchi"], answer: 0, explain: "Organik kislotalar va C vitamini saqlaydi." },
  ],
  49: [
    { q: "Asalari zahari tarkibidagi asosiy peptid qaysi?", options: ["Melittin", "Glitsirrizin", "Giossiamin", "Inulin"], answer: 0, explain: "Melittin asalari zaharining asosiy tarkibiy qismi." },
    { q: "Ona suti nima uchun ishlab chiqariladi?", options: ["Lichinkalarni boqish uchun", "Uyani yopishtirish uchun", "Mum uchun", "Asal uchun"], answer: 0, explain: "Uyani yopishtirish uchun esa propolis ishlatiladi." },
  ],
  51: [
    { q: "Noma'lum mahsulot hidlanganda qanday ehtiyot choralari ko'riladi?", options: ["Qo'l yelpig'ichi bilan, burundan uzoqroqdan", "Burunga yopishtirib", "Chuqur nafas olib", "Tatib ko'rib"], answer: 0, explain: "Ko'p dorivor o'simliklar zaharli." },
    { q: "Tuklar aniqlashda nimaga yordam beradi?", options: ["O'simlik oilasi va turini farqlashga", "Namlikni o'lchashga", "Narxni aniqlashga", "Saqlash muddatiga"], answer: 0, explain: "Oddiy va bezli tuklar tur belgisi bo'lishi mumkin." },
  ],
};
