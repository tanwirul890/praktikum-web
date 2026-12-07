// components/KartuTontonan.jsx
'use client';

import { DAFTAR_STATUS } from '@/lib/validasi';

export default function KartuTontonan({ film, onUbah, onHapus }) {
  return (
    <li className="flex flex-col gap-4 rounded-xl border border-garis bg-kertas p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-judul text-xl font-bold break-words text-hutan">{film.judul}</h2>
          <p className="text-sm text-lumut">Rilis {film.tahun}</p>
        </div>
        <button
          type="button"
          onClick={onHapus}
          aria-label={`Hapus ${film.judul}`}
          className="cursor-pointer rounded-lg px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50"
        >
          Hapus
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-garis pt-4">
        <select
          value={film.status}
          onChange={(e) => onUbah({ status: e.target.value })}
          aria-label={`Status ${film.judul}`}
          className="cursor-pointer rounded-lg border border-garis bg-white px-3 py-1.5 text-sm"
        >
          {DAFTAR_STATUS.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>

        <div className="flex">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onUbah({ rating: n === film.rating ? 0 : n })}
              aria-label={`Beri ${film.judul} rating ${n}`}
              className={`cursor-pointer px-0.5 text-2xl ${
                n <= film.rating ? 'text-matahari' : 'text-garis'
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>
    </li>
  );
}
