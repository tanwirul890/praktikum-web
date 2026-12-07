// components/TombolFavorit.jsx
'use client';

import { useState } from 'react';

const levelHype = ['Biasa aja', 'Lumayan', 'Seru!', 'Keren banget!', 'MASTERPIECE!!'];

export default function TombolFavorit({ judulAnime, aksen }) {
  const [favorit, setFavorit] = useState(false);
  const [jumlahFans, setJumlahFans] = useState(128);
  const [hype, setHype] = useState(0);

  function handleFavorit() {
    if (favorit) {
      setFavorit(false);
      setJumlahFans((prev) => prev - 1);
    } else {
      setFavorit(true);
      setJumlahFans((prev) => prev + 1);
    }
  }

  return (
    <div className="space-y-6" style={{ '--aksen': aksen }}>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleFavorit}
          className={`cursor-pointer rounded-xl px-6 py-3 text-sm font-bold transition active:scale-95 ${
            favorit
              ? 'bg-sakura text-white shadow-[0_0_30px_-6px_var(--color-sakura)]'
              : 'border border-sakura text-sakura hover:bg-sakura hover:text-white'
          }`}
        >
          {favorit ? '♥ Ada di Daftar Favorit' : '♡ Tambah ke Favorit'}
        </button>
        <span className="text-sm text-slate-400">
          <strong className="text-white">{jumlahFans}</strong> otaku memfavoritkan{' '}
          <strong className="text-white">{judulAnime}</strong>
        </span>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          Seberapa hype kamu?
        </p>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setHype(n === hype ? 0 : n)}
                aria-label={`Hype ${n}`}
                className={`cursor-pointer text-2xl transition hover:scale-125 ${
                  n <= hype ? 'text-[var(--aksen)] drop-shadow-[0_0_8px_var(--aksen)]' : 'text-slate-700'
                }`}
              >
                ★
              </button>
            ))}
          </div>
          <span className="font-display text-xl tracking-wider text-white">
            {hype > 0 ? levelHype[hype - 1] : '—'}
          </span>
        </div>
      </div>
    </div>
  );
}
