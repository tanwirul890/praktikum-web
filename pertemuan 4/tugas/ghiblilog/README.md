# GhibliLog - Katalog Film Studio Ghibli

Tugas Terstruktur Modul 4 Praktikum Web (Next.js 16).

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Pemenuhan syarat tugas

| Syarat | Lokasi |
|---|---|
| (a) Server Component + API publik | `app/film/page.js`, `app/film/[id]/page.js`, `lib/ghibli.js` |
| (a) loading.js dan error.js | `app/film/loading.js`, `app/film/error.js` |
| (b) CRUD GET, POST | `app/api/tontonan/route.js` |
| (b) CRUD GET, PATCH, DELETE per ID | `app/api/tontonan/[id]/route.js` |
| (b) Validasi 400 dan cek ID 404 | `lib/validasi.js` dan kedua `route.js` |
| (c) Client Component | `components/DaftarTontonan.jsx` |
| (d) Koleksi uji Postman | `postman/*.json` |
