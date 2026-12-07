// components/DaftarTontonan.jsx
'use client';

import { useEffect, useState } from 'react';
import { DAFTAR_STATUS } from '@/lib/validasi';
import FormTontonan from './FormTontonan';
import KartuTontonan from './KartuTontonan';

// Memanggil API sendiri. Jika statusnya bukan 2xx, pesan dari server dilempar sebagai error.
async function panggilApi(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.pesan || 'Terjadi kesalahan pada server.');
  return json;
}

export default function DaftarTontonan() {
  const [hasil, setHasil] = useState(null); // null berarti data belum dimuat
  const [cari, setCari] = useState('');
  const [status, setStatus] = useState('');
  const [pesan, setPesan] = useState(null); // { jenis: 'sukses' | 'error', teks }
  const [versi, setVersi] = useState(0); // ditambah 1 setiap data berubah

  // Data diambil ulang setiap pencarian, filter, atau isi data berubah
  useEffect(() => {
    let batal = false; // mencegah jawaban lama menimpa jawaban baru
    const params = new URLSearchParams();
    if (cari.trim()) params.set('cari', cari.trim());
    if (status) params.set('status', status);

    panggilApi(`/api/tontonan?${params}`)
      .then((json) => !batal && setHasil(json))
      .catch((err) => !batal && setPesan({ jenis: 'error', teks: err.message }));

    return () => {
      batal = true;
    };
  }, [cari, status, versi]);

  // Dipakai untuk tambah, ubah, dan hapus. Hasilnya true jika berhasil.
  async function ubahData(url, method, body) {
    try {
      const json = await panggilApi(url, method, body);
      setPesan({ jenis: 'sukses', teks: json.pesan });
      setVersi((v) => v + 1);
      return true;
    } catch (err) {
      setPesan({ jenis: 'error', teks: err.message });
      return false;
    }
  }

  const ringkasan = hasil?.ringkasan ?? { semua: 0, selesai: 0 };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-judul text-4xl font-bold text-hutan">Daftar Tontonan</h1>
          <p className="mt-1 text-lumut">Catat film Ghibli yang ingin dan sudah kamu tonton.</p>
        </div>
        <p className="rounded-full bg-hutan px-5 py-2 text-sm font-semibold text-kertas">
          {ringkasan.selesai} dari {ringkasan.semua} film selesai
        </p>
      </div>

      <FormTontonan onTambah={(data) => ubahData('/api/tontonan', 'POST', data)} />

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={cari}
          onChange={(e) => setCari(e.target.value)}
          placeholder="Cari judul film..."
          aria-label="Cari judul film"
          className="min-w-56 flex-1 rounded-lg border border-garis bg-kertas px-4 py-2 text-sm"
        />
        {['', ...DAFTAR_STATUS].map((pilihan) => (
          <button
            key={pilihan}
            type="button"
            onClick={() => setStatus(pilihan)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
              status === pilihan
                ? 'border-hutan bg-hutan text-kertas'
                : 'border-garis bg-kertas hover:border-lumut'
            }`}
          >
            {pilihan || 'Semua'}
          </button>
        ))}
      </div>

      {pesan && (
        <p
          role="status"
          className={`rounded-lg border px-4 py-3 text-sm ${
            pesan.jenis === 'error'
              ? 'border-red-300 bg-red-50 text-red-800'
              : 'border-green-300 bg-green-50 text-green-900'
          }`}
        >
          {pesan.teks}
        </p>
      )}

      {hasil === null ? (
        pesan?.jenis !== 'error' && <p className="text-sm text-lumut">Memuat daftar tontonan...</p>
      ) : hasil.data.length === 0 ? (
        <p className="rounded-xl border border-dashed border-garis py-12 text-center text-lumut">
          Tidak ada film yang cocok.
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {hasil.data.map((film) => (
            <KartuTontonan
              key={film.id}
              film={film}
              onUbah={(data) => ubahData(`/api/tontonan/${film.id}`, 'PATCH', data)}
              onHapus={() => ubahData(`/api/tontonan/${film.id}`, 'DELETE')}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
