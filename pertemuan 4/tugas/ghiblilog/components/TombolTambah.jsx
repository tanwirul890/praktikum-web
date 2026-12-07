// components/TombolTambah.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function TombolTambah({ judul, tahun }) {
  const [status, setStatus] = useState('siap'); // siap | mengirim | berhasil | gagal

  async function handleKlik() {
    setStatus('mengirim');
    try {
      const res = await fetch('/api/tontonan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul, tahun }),
      });
      setStatus(res.ok ? 'berhasil' : 'gagal');
    } catch {
      setStatus('gagal');
    }
  }

  if (status === 'berhasil') {
    return (
      <p className="text-sm font-semibold text-hutan">
        ✓ Sudah ditambahkan.{' '}
        <Link href="/" className="underline">
          Lihat Daftar Tontonan
        </Link>
      </p>
    );
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleKlik}
        disabled={status === 'mengirim'}
        className="cursor-pointer rounded-lg bg-matahari px-5 py-2.5 text-sm font-bold text-tinta hover:brightness-95 disabled:opacity-60"
      >
        {status === 'mengirim' ? 'Menambahkan...' : '+ Tambah ke Daftar Tontonan'}
      </button>
      {status === 'gagal' && (
        <p className="mt-2 text-sm text-red-700">Gagal menambahkan film, silakan coba lagi.</p>
      )}
    </div>
  );
}
