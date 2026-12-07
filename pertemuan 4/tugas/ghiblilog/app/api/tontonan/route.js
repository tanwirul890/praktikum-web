// app/api/tontonan/route.js
import { NextResponse } from 'next/server';
import { getSemuaTontonan, tambahTontonan } from '@/lib/tontonanStore';
import { bacaBody, cekTontonan } from '@/lib/validasi';

// GET /api/tontonan, bisa ditambah ?cari=totoro dan ?status=Selesai
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const cari = (searchParams.get('cari') || '').trim().toLowerCase();
  const status = searchParams.get('status') || '';

  const semua = getSemuaTontonan();
  const data = semua.filter(
    (item) =>
      item.judul.toLowerCase().includes(cari) && (status === '' || item.status === status)
  );

  const ringkasan = {
    semua: semua.length,
    selesai: semua.filter((item) => item.status === 'Selesai').length,
  };

  return NextResponse.json({ total: data.length, ringkasan, data });
}

// POST /api/tontonan
export async function POST(request) {
  const body = await bacaBody(request);
  if (!body) {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  // Judul dan tahun wajib ada, status dan rating punya nilai awal
  const { judul = '', tahun = null, status = 'Belum Ditonton', rating = 0 } = body;
  const pesanError = cekTontonan({ judul, tahun, status, rating });
  if (pesanError) {
    return NextResponse.json({ pesan: pesanError }, { status: 400 });
  }

  const data = tambahTontonan({ judul: judul.trim(), tahun, status, rating });
  return NextResponse.json({ pesan: 'Film berhasil ditambahkan.', data }, { status: 201 });
}
