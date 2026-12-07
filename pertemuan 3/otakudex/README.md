# OtakuDex — Katalog Anime (Next.js 16 App Router)

Tugas mandiri Modul 3 Praktikum Web: katalog 14 anime dengan tema gelap ala manga.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000 (butuh Node.js ≥ 20.9).

## Pemenuhan syarat tugas

| Syarat | Lokasi |
|---|---|
| Root Layout | `app/layout.js` (Navbar + footer bersama) |
| Active Link (`usePathname`) | `components/Navbar.jsx` |
| Halaman statis (4) | `/` `app/page.js`, `/anime` `app/anime/page.js`, `/jadwal` `app/jadwal/page.js`, `/tentang` `app/tentang/page.js` |
| Nested Layout | `app/anime/layout.js` (banner muncul di `/anime` dan `/anime/[id]`) |
| Dynamic Route (`await params`) | `app/anime/[id]/page.js` |
| Halaman 404 | `app/not-found.js` (+ `notFound()` jika id anime tidak ada) |
| Client Component (`'use client'`) | `Navbar.jsx`, `FilterAnime.jsx` (cari + filter genre), `TombolFavorit.jsx` (favorit + rating hype) |

## Struktur

```
app/
  layout.js            Root Layout
  page.js              Beranda
  not-found.js         404
  globals.css          Tema (Tailwind v4 @theme)
  tentang/page.js
  jadwal/page.js
  anime/
    layout.js          Nested Layout
    page.js            Katalog + filter
    [id]/page.js       Detail anime (Dynamic Route)
components/
  Navbar.jsx           'use client'
  FilterAnime.jsx      'use client'
  TombolFavorit.jsx    'use client'
  AnimeCard.jsx
data/anime.js          Data lokal 14 anime
public/images/         Key visual tiap anime
```

Coba buka `/anime/naruto` untuk melihat halaman 404 dari Dynamic Route.
