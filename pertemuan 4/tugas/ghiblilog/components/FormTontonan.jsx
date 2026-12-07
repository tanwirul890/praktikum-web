// components/FormTontonan.jsx
'use client';

import { useState } from 'react';

export default function FormTontonan({ onTambah }) {
  const [judul, setJudul] = useState('');
  const [tahun, setTahun] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const berhasil = await onTambah({ judul, tahun: Number(tahun) });
    if (berhasil) {
      setJudul('');
      setTahun('');
    }
  }

  const gayaInput = 'rounded-lg border border-garis bg-white px-4 py-2 text-sm';

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap gap-3 rounded-xl border border-garis bg-kertas p-5"
    >
      <input
        value={judul}
        onChange={(e) => setJudul(e.target.value)}
        placeholder="Judul film"
        aria-label="Judul film"
        className={`${gayaInput} min-w-56 flex-1`}
      />
      <input
        type="number"
        value={tahun}
        onChange={(e) => setTahun(e.target.value)}
        placeholder="Tahun rilis"
        aria-label="Tahun rilis"
        className={`${gayaInput} w-36`}
      />
      <button
        type="submit"
        className="cursor-pointer rounded-lg bg-matahari px-5 py-2 text-sm font-bold text-tinta hover:brightness-95"
      >
        Tambah Film
      </button>
    </form>
  );
}
