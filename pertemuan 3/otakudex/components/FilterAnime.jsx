// components/FilterAnime.jsx
'use client';

import { useState } from 'react';
import AnimeCard from '@/components/AnimeCard';

export default function FilterAnime({ daftarAnime, daftarGenre }) {
  const [genreAktif, setGenreAktif] = useState('Semua');
  const [kataKunci, setKataKunci] = useState('');
  const [hanyaOngoing, setHanyaOngoing] = useState(false);

  const hasil = daftarAnime.filter((anime) => {
    const cocokGenre = genreAktif === 'Semua' || anime.genre.includes(genreAktif);
    const cocokCari = anime.judul.toLowerCase().includes(kataKunci.toLowerCase().trim());
    const cocokStatus = !hanyaOngoing || anime.status !== 'Tamat';
    return cocokGenre && cocokCari && cocokStatus;
  });

  return (
    <div className="space-y-6">
      {/* Kontrol pencarian & filter */}
      <div className="flex flex-col gap-4 rounded-2xl border border-line bg-panel p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">⌕</span>
            <input
              type="text"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              placeholder="Cari judul anime..."
              className="w-full rounded-xl border border-line bg-ink py-3 pl-10 pr-4 text-sm text-white placeholder:text-slate-600 focus:border-sakura focus:outline-none"
            />
          </div>
          <label className="flex cursor-pointer select-none items-center gap-3 text-sm text-slate-300">
            <button
              type="button"
              role="switch"
              aria-checked={hanyaOngoing}
              onClick={() => setHanyaOngoing((prev) => !prev)}
              className={`relative h-6 w-11 cursor-pointer rounded-full transition ${
                hanyaOngoing ? 'bg-emerald-500' : 'bg-line'
              }`}
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${
                  hanyaOngoing ? 'left-6' : 'left-1'
                }`}
              />
            </button>
            Hanya yang On Going
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {daftarGenre.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setGenreAktif(genre)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                genreAktif === genre
                  ? 'bg-sakura text-white shadow-[0_0_20px_-4px_var(--color-sakura)]'
                  : 'border border-line text-slate-400 hover:border-slate-500 hover:text-white'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-slate-500">
        Menampilkan <strong className="text-white">{hasil.length}</strong> dari {daftarAnime.length} anime
        {genreAktif !== 'Semua' && (
          <>
            {' '}bergenre <strong className="text-sakura">{genreAktif}</strong>
          </>
        )}
      </p>

      {hasil.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line py-16 text-center">
          <p className="font-display text-4xl text-slate-600">(╥﹏╥)</p>
          <p className="mt-3 text-slate-400">Anime yang kamu cari tidak ditemukan.</p>
          <button
            type="button"
            onClick={() => {
              setGenreAktif('Semua');
              setKataKunci('');
              setHanyaOngoing(false);
            }}
            className="mt-4 cursor-pointer text-sm font-semibold text-sakura hover:underline"
          >
            Reset filter
          </button>
        </div>
      )}
    </div>
  );
}
