// app/tentang/page.js — Halaman statis (/tentang)
import Link from 'next/link';

export const metadata = {
  title: 'Tentang — OtakuDex',
};

const fitur = [
  { ikon: '🗂️', judul: 'Katalog Terkurasi', isi: 'Anime pilihan dari berbagai genre, lengkap dengan studio, kreator, dan sinopsis singkat.' },
  { ikon: '🔎', judul: 'Filter Genre', isi: 'Saring anime berdasarkan genre dan status tayang secara instan tanpa reload halaman.' },
  { ikon: '♥', judul: 'Favorit & Hype', isi: 'Tandai anime favoritmu dan beri skor hype langsung di halaman detail.' },
];

const teknologi = [
  ['Root Layout', 'app/layout.js — Navbar & footer bersama'],
  ['Active Link', 'usePathname() di components/Navbar.jsx'],
  ['Nested Layout', 'app/anime/layout.js — banner zona katalog'],
  ['Dynamic Route', 'app/anime/[id]/page.js dengan await params'],
  ['Halaman 404', 'app/not-found.js + notFound()'],
  ['Client Component', 'Navbar, FilterAnime, TombolFavorit'],
];

export default function TentangPage() {
  return (
    <div className="space-y-12">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sakura">Tentang Kami</p>
        <h1 className="font-display text-6xl tracking-wide text-white">
          Apa itu <span className="text-sakura">OtakuDex</span>?
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-slate-400">
          OtakuDex adalah katalog anime mini buatan mahasiswa untuk membantu sesama penggemar
          menemukan tontonan berikutnya. Proyek ini dibuat sebagai Tugas Terstruktur Modul 3
          Praktikum Web menggunakan Next.js 16 dan App Router.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        {fitur.map((f) => (
          <div
            key={f.judul}
            className="rounded-2xl border border-line bg-panel p-6 transition hover:-translate-y-1 hover:border-sakura/50"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sakura/15 text-2xl text-sakura">
              {f.ikon}
            </span>
            <h2 className="mt-4 font-display text-2xl tracking-wide text-white">{f.judul}</h2>
            <p className="mt-1 text-sm text-slate-400">{f.isi}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
        <h2 className="font-display text-3xl tracking-wide text-white">Konsep Next.js yang Dipakai</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {teknologi.map(([nama, ket]) => (
            <li key={nama} className="flex gap-3 rounded-xl bg-ink/60 p-4">
              <span className="mt-0.5 text-neon">✦</span>
              <div>
                <p className="text-sm font-bold text-white">{nama}</p>
                <p className="font-mono text-xs text-slate-500">{ket}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href="/anime"
        className="inline-block rounded-xl bg-sakura px-6 py-3 text-sm font-bold text-white shadow-[5px_5px_0_0_var(--color-neon)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_var(--color-neon)]"
      >
        Mulai Jelajahi Anime
      </Link>
    </div>
  );
}
