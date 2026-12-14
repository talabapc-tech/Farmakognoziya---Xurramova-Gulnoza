# Farmakognoziya - Xurramova Gulnoza

"Farmakognoziya va botanika asoslari" modulining ishchi o'quv dasturi asosida tayyorlangan raqamli resurs.
Telefon ilovasi shaklida ishlaydi: 52 mavzu, bilim kartalari, lotincha lug'at, test, baholash mezonlari va manbalar.

- Tuzuvchi: Xurramova Gulnoza, Shahrisabz Abu Ali ibn Sino nomidagi Jamoat salomatligi texnikumi
- Texnologiya: Next.js (App Router), React, TypeScript. Statik eksport, server kerak emas.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda http://localhost:3000 ni oching.

## Build

```bash
npm run build
```

Tayyor sayt `out/` papkasida chiqadi. Uni istalgan statik hostingga qo'yish mumkin. Vercel'da repozitoriyni ulash kifoya.

## Tuzilishi

- `app/` sahifalar: Mavzular (`/`), Bilim, Test, Ma'lumot
- `components/` interaktiv qismlar (mavzu oynasi, kartalar, test, o'zlashtirish hisobi)
- `lib/data.ts` barcha mazmun: mavzular, kartalar, lug'at, savollar, manbalar

O'zlashtirilgan mavzular belgisi faqat o'sha qurilmadagi brauzerda saqlanadi.

## Manbalar haqida

10 ta manba ochiq sahifalarda o'qilgan (fayllar yuklanmagan). Ularning qanchasi o'qilgani saytning "Ma'lumot" bo'limida yozilgan.
Ombor zararkunandalari bo'yicha o'qilgan manbalarda ma'lumot topilmadi: bu mavzu uchun darslikka murojaat qiling.
