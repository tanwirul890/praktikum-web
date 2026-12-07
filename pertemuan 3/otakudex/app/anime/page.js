// app/anime/page.js — Katalog Anime (/anime)
import { daftarAnime, daftarGenre } from '@/data/anime';
import FilterAnime from '@/components/FilterAnime';

export const metadata = {
  title: 'Katalog Anime — OtakuDex',
};

export default function KatalogAnimePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-sakura">Koleksi Lengkap</p>
        <h1 className="font-display text-6xl tracking-wide text-white">Katalog Anime</h1>
        <p className="mt-1 max-w-xl text-slate-400">
          Cari judul atau saring berdasarkan genre, lalu klik kartu untuk membaca sinopsis lengkapnya.
        </p>
      </div>

      {/* Data dikirim dari Server Component ke Client Component lewat props */}
      <FilterAnime daftarAnime={daftarAnime} daftarGenre={daftarGenre} />
    </div>
  );
}
