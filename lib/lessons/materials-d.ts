import type { Section } from "../lesson-types";

/**
 * Kurs materiallari asosida qo'shilgan bo'limlar (src: [11] ma'ruza matnlari).
 * 44, 45, 48, 49-mavzular: oshlovchi moddalar, kam o'rganilgan mahsulotlar, asalari mahsulotlari.
 */
export const materialsD: Record<number, Section[]> = {
  44: [
    {
      title: "Gallalar va oshlovchi moddali xom ashyo",
      src: [11],
      blocks: [
        {
          t: "p",
          text: "Gallalar (bujg'unlar) hasharotlar o'simlik a'zosini teshib, tuxum qo'yishi natijasida hosil bo'ladigan o'simtalar. Jarohatlangan joyda hujayra shirasi va oziq moddalar to'planadi. Shuning uchun oshlovchi moddali o'simliklarda paydo bo'lgan gallalar taninga boy bo'ladi (30–77% gacha), ulardan toza tanin olinadi.",
        },
        {
          t: "mono",
          title: "Gallalar",
          items: [
            {
              uz: "Turkiya gallasi",
              latin: "Gallae turcicae",
              part: "galla",
              tarkib: "50–60%, ba'zan 80% gacha tanin, sof galla kislota, smola, qand va kraxmal.",
              use: "Tanin olinadi. Gallalardan olingan spirtli ajratma (nastoyka) antiseptik sifatida ishlatiladi.",
              note: "Eman turi (Quercus infectoria) bargini Cynips avlodiga kiruvchi hasharot teshib, tuxum qo'yishidan hosil bo'ladi. Gallalar kuzda terib olinadi: yumaloq, qattiq, mo'rt, suvda cho'kadigan, qalin devorli, yashil-kulrang.",
            },
            {
              uz: "Xitoy gallasi",
              latin: "Gallae chinensis",
              part: "galla",
              tarkib: "50–80% gacha tanin.",
              use: "Tanin olinadi.",
              note: "Sumak avlodiga kiruvchi Rhus semialata shoxlarini hasharot teshib tuxum qo'yishidan hosil bo'ladi. Xitoy va Hindistonda o'sadi. Cho'zinchoq, qo'ng'ir, ichi kovak, yupqa devorli yirik gallalar.",
            },
            {
              uz: "Pista gallasi",
              latin: "Gallae Pistaciae",
              part: "galla",
              tarkib: "30–45% gacha tanin.",
              use: "Tanin olinadi.",
              note: "Pista daraxti bargini hasharot teshib tuxum qo'yishidan hosil bo'ladi.",
            },
          ],
        },
        {
          t: "mono",
          title: "Tanin olinadigan barglar",
          items: [
            {
              uz: "Sumak bargi",
              latin: "Folia Rhus coriariae (Rhus coriaria)",
              part: "barg",
              family: "Anacardiaceae (Pistadoshlar)",
              tarkib: "10–20,9% tanin, 4,8% gacha galla kislota va uning efirlari, flavonoidlar.",
              use: "Tanin olinadi.",
            },
            {
              uz: "Skumpiya bargi",
              latin: "Folia Cotini coggygriae (Cotinus coggygria)",
              part: "barg",
              family: "Anacardiaceae (Pistadoshlar)",
              use: "Tanin olinadi.",
            },
          ],
        },
      ],
    },
  ],

  45: [
    {
      title: "Oshlovchi moddalar: ma'ruza matni bo'yicha qo'shimchalar",
      src: [11],
      blocks: [
        {
          t: "list",
          title: "Umumiy belgilari",
          items: [
            "Bir nechta gidroksil (OH) saqlovchi benzol yadrosi bor: demak ular polifenollar.",
            "OH guruhlar kamida ikkita (pirokatexin) yoki uchta (pirogallol) bo'ladi.",
            "Ishqor ishtirokida 180–200 °C gacha qizdirilsa pirokatexin yoki pirogallol ajralib chiqadi.",
            "Suvdagi eritmasi kuchsiz kislotali kolloid eritma. Oqsil, og'ir metall tuzlari va alkaloidlarni cho'ktirishi mumkin. FeCl3 bilan qora-yashil yoki qora-ko'k cho'kma beradi.",
            "Hozirgi tasnifni G.G. Povarnin 1911-yilda ishlab chiqqan, Freydenberg 1919–1920-yillarda uni o'z tasnifiga asos qilgan.",
          ],
        },
        {
          t: "list",
          title: "Gidrolizlanuvchi tanidlarning ichki guruhlari",
          items: [
            "Gallotaninlar (galloilgeksozalar): galla kislotaning uglevodlar bilan murakkab efirlari, haqiqiy glikozidlar. Gidrolizlanganda galla kislota va geksozalar ajraladi.",
            "Ellagotaninlar: gidrolizlanganda ellag kislota ajratadi.",
            "Depsidlar haqiqiy oshlovchi moddalarga kirmaydi: jelatina bilan cho'kmaydi va terini oshlamaydi.",
            "Yuqori darajada jipslangan tanidlar va flobafenlar yaxshi o'rganilmagan.",
          ],
        },
        {
          t: "table",
          title: "Sifat reaksiyalari (mahsulotning 10% li suvli ajratmasi bilan)",
          head: ["Reaktiv", "Natija"],
          rows: [
            ["Temir-ammoniyli achchiq", "qora-ko'k (pirogallol), qora-yashil (pirokatexin)"],
            ["FeCl3", "qora-yashil (pirokatexin)"],
            ["Alkaloid eritmasi", "rangsiz cho'kma"],
            ["Shilliq moddalar", "rangsiz cho'kma"],
            ["1% jelatin", "rangsiz cho'kma"],
          ],
        },
        {
          t: "p",
          text: "Pirokatexin va pirogallol unumlarini ajratish uchun tasniflash reaksiyalari ham qo'llanadi: 10% li ajratmaga xlorid kislota va 40% li formalin qo'shib, g'isht rang cho'kma hosil bo'lguncha qaynatiladi (kondensatsiyalangan tanidlar cho'kadi). Katexinlarga vanilin va xlorid kislota bilan reaksiya, qo'rg'oshin atsetat va sirka kislota ham ishlatiladi.",
        },
        {
          t: "flow",
          title: "Miqdorini aniqlash: Levental–Kursanov usuli (XI DF)",
          steps: [
            { label: "Ajratma tayyorlash", sub: "Mahsulot ustiga qaynoq suv quyilib, suv hammomida 30 daqiqa qizdiriladi. Paxta orqali o'lchov kolbasiga suziladi." },
            { label: "Titrlash", sub: "Ajratmadan 25 ml olinib, suv va indigosulfon kislota qo'shiladi, KMnO4 ning 0,02 mol/l eritmasi bilan titrlanadi." },
            { label: "Indikator", sub: "Indigosulfon kislota tanidlar oksidlanib bo'lgan zahoti oksidlanib, eritma rangi o'zgaradi (titrlash tugaydi)." },
            { label: "Nazorat va hisob", sub: "Tanidlarsiz holda ham titrlash o'tkaziladi (nazorat). Natija farqdan, namunaning og'irligi va namlik hisobga olinib, foizda chiqariladi." },
          ],
        },
        {
          t: "note",
          kind: "eslab",
          text: "Toshkent farmatsevtika instituti professorlari R.L. Xazanovich va X.X. Xolmatov tanidlar miqdorini aniqlashning yangi usulini taklif qilgan: umumiy tanid titrlanadi, keyin kondensatsiyalangan tanidlar cho'ktirilib, gidrolizlanuvchilari alohida titrlanadi. Ularning farqidan kondensatsiyalangan tanidlar miqdori topiladi.",
        },
      ],
    },
    {
      title: "Monografiyalar: burishtiruvchi o'simliklar",
      src: [11],
      blocks: [
        {
          t: "mono",
          title: "Ma'ruza matnidagi o'simliklar",
          items: [
            {
              uz: "Eman (dub) po'stlog'i",
              latin: "Cortex Quercus (Quercus robur)",
              part: "po'stloq",
              family: "Fagaceae",
              tarkib: "7–20% pirogallol tipidagi oshlovchi moddalar, 1,6% ellag va galla kislotalar, flobafen, flavonoidlar.",
              use: "Burishtiruvchi va antiseptik: og'iz bo'shlig'i kasalliklari, tomoq yallig'lanishi, milkdan qon ketishi, og'izdan yoqimsiz hid.",
              prep: "Qaynatma. Choylar tarkibiga kiradi.",
            },
            {
              uz: "Ilonsimon taron ildizpoyasi",
              latin: "Rhizomata Bistortae (Polygonum bistorta)",
              part: "ildizpoya",
              family: "Torondoshlar (Polygonaceae)",
              tarkib: "15–25% pirogallol tipidagi oshlovchi moddalar, 0,44% galla va ellag kislotalar, katexin, antraxinon, vitamin C, 25% kraxmal.",
              use: "Burishtiruvchi va antiseptik: me'da-ichak va og'iz bo'shlig'i kasalliklarida.",
            },
            {
              uz: "Zangvizorba ildizpoyasi bilan ildizi",
              latin: "Rhizomata et radices Sanguisorbae (Sanguisorba officinalis)",
              part: "ildizpoya, ildiz",
              family: "Ra'noguldoshlar (Rosaceae)",
              tarkib: "12–20% gacha (ba'zan 40%) pirogallol tipidagi oshlovchi moddalar, 2,5–4% saponinlar (sangvisorbin, poterin).",
              use: "Burishtiruvchi. Me'da-ichak va akusherlik-ginekologiyada qon to'xtatuvchi.",
            },
            {
              uz: "G'ozpanja ildizpoyasi",
              latin: "Rhizomata Tormentillae (Potentilla erecta)",
              part: "ildizpoya",
              family: "Ra'noguldoshlar (Rosaceae)",
              tarkib: "15–30% oshlovchi moddalar, saponin tormentozid, flobafen va flavonoidlar.",
              use: "Antiseptik va burishtiruvchi: og'iz bo'shlig'i yallig'lanishi, me'da va ichak kasalliklari, teri kuyganda.",
              prep: "Qaynatma, nastoyka. Choylar tarkibiga kiradi.",
            },
            {
              uz: "Chernika mevasi",
              latin: "Fructus Myrtilli (Vaccinium myrtillus)",
              part: "meva",
              family: "Erikadoshlar (Ericaceae)",
              tarkib: "12% gacha pirokatexin oshlovchi moddalar, antotsianlar, 7% gacha organik kislotalar, 30% gacha qandlar, vitamin C, karotin.",
              use: "Ich ketishida, ayniqsa bolalarda.",
            },
            {
              uz: "Qizilpoycha (dalachoy) yer ustki qismi",
              latin: "Herba Hyperici (Hypericum perforatum)",
              part: "o't",
              family: "Dalachoydoshlar (Hypericaceae)",
              tarkib: "10–12,8% oshlovchi moddalar, 0,1–0,4% antratsen unumlari (giperitsin), 0,7% flavonoidlar (giperozid, rutin, kversetin, kversitrin), 0,1–0,33% efir moyi, karotin va vitamin C.",
              use: "Burishtiruvchi, yara to'qimasini tez bitiruvchi. Me'da-ichak va og'iz bo'shlig'i kasalliklari, 2–3-darajali kuyishlar.",
              prep: "Damlama, nastoyka, suyuq ekstrakt, imanin va novoimanin (bakteritsid, yara va yiringli yaralarda surtma), peflavit (katexinlar yig'indisi, vitamin P ta'sirli tabletka).",
              note: "Ma'ruzada dag'al dalachoy (Hypericum scabrum) ham tilga olingan.",
            },
          ],
        },
      ],
    },
  ],

  48: [
    {
      title: "Monografiyalar: kam o'rganilgan o'simlik va zamburug'lar",
      src: [11],
      blocks: [
        {
          t: "mono",
          title: "Ma'ruza matnidagi mahsulotlar",
          items: [
            {
              uz: "Chaga (qayin zamburug'i)",
              latin: "Fungus betulinus (Inonotus obliquus)",
              part: "zamburug'",
              tarkib: "Ta'sir etuvchi moddalar murakkab: xromogen kompleks. Gidrolizlanganda fenolaldegidlar, polifenollar, aromatik oksikislotalar va ularning xinonlari hosil bo'ladi.",
              use: "Operatsiya qilib bo'lmaydigan o'smalar va me'da-ichak kasalliklari (surunkali gastrit, me'da yarasi) davosida ishlatiladi. O'sma o'sishini sekinlashtirib, bemor ahvolini bir oz yaxshilaydi.",
              prep: "Quyuq ekstrakt, damlama, befungin, BIN tabletkasi, BINAN-8 tabletkasi.",
              note: "Faqat vrach nazoratida ishlatiladi.",
            },
            {
              uz: "Maymunjon mevasi",
              latin: "Fructus Rubi idaei (Rubus idaeus)",
              part: "meva",
              family: "Ra'noguldoshlar (Rosaceae)",
              tarkib: "22% gacha organik kislotalar (olma, limon, salitsil, vino, chumoli), 45 mg% gacha vitamin C, qandlar, antotsianlar, oshlovchi moddalar.",
              use: "Shamollaganda terlatuvchi. Sharbati suyuq dorilar ta'mini yaxshilash uchun.",
            },
            {
              uz: "Levzeya (maral ildizi) ildizpoyasi bilan ildizi",
              latin: "Rhizomata cum radicibus Leuzeae (Rhaponticum carthamoides)",
              part: "ildizpoya, ildiz",
              family: "Astradoshlar (Asteraceae)",
              tarkib: "0,1% askorbin kislota, karotin, inulin, triterpen saponinlar, fitoekdizonlar, lignanlar, efir moyi, aromatik kislotalar, 5% oshlovchi moddalar. Asosiy ta'sir qiluvchi moddalar lignanlar va fitoekdizonlar bo'lishi mumkin.",
              use: "Asab sistemasining funksional buzilishlarida, miya va tananing jismoniy charchog'ida tonusni ko'taruvchi.",
            },
            {
              uz: "Og'ma sallagul (pion) ildizpoyasi bilan ildizi va yer ustki qismi",
              latin: "Rhizomata et radices, herba Paeoniae (Paeonia anomala)",
              part: "ildizpoya, ildiz, o't",
              family: "Ayiqtovondoshlar (Ranunculaceae)",
              tarkib: "1,6% gacha efir moyi, salitsin glikozidi, 73,5% kraxmal, 1,66–2,6% iridoidlar, saponinlar, alkaloidlar, oshlovchi moddalar, mikroelementlar.",
              use: "Nevrasteniya, uyqusizlik va asab sistemasining funksional buzilishlarida tinchlantiruvchi.",
              prep: "Nastoyka (40% spirtda). 10% li nastoyka nafas funksiyasi va qon bosimini o'zgartirmay markaziy nerv sistemasini tinchlantiradi.",
            },
            {
              uz: "Ortosifon (buyrak choyi) bargi",
              latin: "Folia Orthosiphonis (Orthosiphon stamineus)",
              part: "barg",
              family: "Yasnotkadoshlar (Lamiaceae)",
              tarkib: "Triterpen saponinlar, inozit, achchiq ortosifon glikozidi, 1,5% gacha vino va limon kislotalari, 0,2–0,66% efir moyi, 5–6% oshlovchi moddalar, ko'p kaliy tuzlari.",
              use: "Siydik haydovchi: buyrak toshi va xoletsistitda. Yurak glikozidlari bilan birga yurak-qon tomir sistemasining II–III daraja kasalliklarida.",
            },
          ],
        },
      ],
    },
    {
      title: "Zuluk (bdelloterapiya)",
      src: [11],
      blocks: [
        {
          t: "p",
          text: "Meditsina zulugi (Hirudo medicinalis) tishlovchi chuvalchanglar qatoriga kiradi. Zuluklar oqmaydigan yoki sekin oqadigan suvlarda, o't bilan qoplangan havzalarda ko'paytiriladi. Tabiiy sharoitda 3 yilda katta bo'ladi, hozir esa 1 yilda o'stirish sharoiti yaratilgan.",
        },
        {
          t: "list",
          title: "Ma'ruzadagi asosiy ma'lumotlar",
          items: [
            "Zuluk qon so'rganda uning hajmi 3–4 baravar kattalashadi. Qon 10 ta xaltachali me'dasiga tushadi.",
            "Ishlatish uchun 1–5 g li, juda yosh ham, qari ham bo'lmagan, hali qon so'rmagan zuluklar olinadi.",
            "Zuluklar toza suv solingan, og'zi doka bilan berkitilgan shisha idishlarda saqlanadi. Suv har kuni almashtiriladi.",
            "Zuluk girudin fermentini chiqaradi: girudin qonning ivishiga yo'l qo'ymaydi.",
            "Ko'rsatmalar: gipertoniya, tromboflebit, qon ichki a'zolarga to'planib qolganda va boshqa kasalliklar.",
            "Zuluklar bilan davolash bdelloterapiya deyiladi (yunoncha bdella: zuluk, terapiya: davolash).",
          ],
        },
        {
          t: "note",
          kind: "ehtiyot",
          text: "Zuluk bilan davolash faqat shifokor ko'rsatmasi bo'yicha o'tkaziladi.",
        },
      ],
    },
  ],

  49: [
    {
      title: "Asalari mahsulotlari: ma'ruza matnidan",
      src: [11],
      blocks: [
        {
          t: "p",
          text: "Asalari oilasi poshsha ari (ona), ishchi ari va erkak arilardan iborat. Ishchi arilar gul nektarini yig'ib, undan asal tayyorlaydi. O'z tanasidagi bezlar ishlab chiqargan mumdan uya yasaydi, ona ari esa unga tuxum qo'yadi.",
        },
        {
          t: "mono",
          title: "Asalari mahsulotlari",
          items: [
            {
              uz: "Asalari zahari",
              latin: "Venenum apis",
              part: "zahar bezlari mahsuloti",
              family: "Hayvon mahsuloti",
              tarkib: "Tiniq, hidi asalga o'xshash, achchiq-o'tkir mazali, kislotali. Tarkibida chumoli, xlorid va ortofosfat kislotalari, magniy fosfat, oqsil moddalar, xolin, gistamin, triptofan, efir moyi va fermentlar. Tez quriydi, haroratda oson parchalanmaydi, kuchli antibiotik xossaga ega.",
              use: "Turli surtma dorilar tarkibiga kiradi.",
              note: "Bitta asalaridan 0,085 mg zahar olinadi. Olish usuli: g'azablantirilgan ari nayzasi bilan filtr qog'oziga yoki yupqa hayvon terisiga zaharini yuboradi.",
            },
            {
              uz: "Ona ari suti",
              latin: "Lac apis reginae",
              part: "sut",
              family: "Hayvon mahsuloti",
              tarkib: "Oq rangli quyuq modda: 18% oqsil, 5,5% yog', 10–17% qand, 1% tuzlar, vitamin B1, B2, B12, E, PP, pantoten va folat kislotalar, gormonlar.",
              use: "Organizm tonusini oshiradi, bakteritsid ta'sirga ega. Bolalar darmonsizlanganda, ishtaha bo'lmaganda, ona suti kamayib ketganda beriladi.",
              prep: "Apilak: tabletka yoki poroshok.",
            },
            {
              uz: "Propolis (asalari elimi)",
              latin: "Propolis",
              part: "smolali modda",
              family: "Hayvon mahsuloti",
              tarkib: "55% smola va balzam, 30% gacha gul changi. Vitaminlar, kumarinlar (eskuletin, skopoletin), flavonoidlar, polisaxaridlar, mikroelementlar, kofe, n-kumar va ferul kislotalar.",
              use: "Bakteritsid, yallig'lanishga qarshi, yarani tez bitiradi. Spirtli eritmasi me'da va o'n ikki barmoqli ichak yarasida ham ishlatiladi.",
              prep: "Propolisozid va proposol aerozollari (tarkibida chakanda moyi ham bor).",
              note: "Asalarilar uyaning devorlarini yopish uchun uni terak, qayin, archa va boshqa daraxtlar kurtaklaridan yig'adi.",
            },
            {
              uz: "Asalari mumi",
              latin: "Cera",
              part: "mum",
              family: "Hayvon mahsuloti",
              use: "Ishchi arilar tanasidagi bezlar ishlab chiqaradi. Mazlar va malhamlar tayyorlashda ishlatiladi.",
            },
          ],
        },
        {
          t: "note",
          kind: "ehtiyot",
          text: "Asalari zahari va boshqa asalari mahsulotlari kuchli allergen bo'lishi mumkin. Ma'ruzaga ko'ra, bir yo'la 10–15 ta ari chaqqanda zaharlanish, juda ko'p chaqqanda o'lim xavfi bor. Apiterapiya faqat shifokor nazoratida.",
        },
      ],
    },
  ],
};
