// app/api/tontonan/[id]/route.js
import { NextResponse } from 'next/server';
import { cariTontonan, hapusTontonan } from '@/lib/tontonanStore';
import { bacaBody, cekTontonan } from '@/lib/validasi';

function tidakDitemukan(id) {
  return NextResponse.json(
    { pesan: `Film dengan ID ${id} tidak ditemukan.` },
    { status: 404 }
  );
}

// GET /api/tontonan/:id
export async function GET(_request, { params }) {
  const { id } = await params;
  const item = cariTontonan(id);
  if (!item) return tidakDitemukan(id);

  return NextResponse.json({ data: item });
}

// PATCH /api/tontonan/:id - mengubah sebagian data
export async function PATCH(request, { params }) {
  const { id } = await params;
  const item = cariTontonan(id);
  if (!item) return tidakDitemukan(id);

  const body = await bacaBody(request);
  if (!body) {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }

  // Hanya field ini yang boleh diubah
  const perubahan = {};
  for (const field of ['judul', 'tahun', 'status', 'rating']) {
    if (body[field] !== undefined) perubahan[field] = body[field];
  }
  if (Object.keys(perubahan).length === 0) {
    return NextResponse.json({ pesan: 'Tidak ada data yang diubah.' }, { status: 400 });
  }

  const pesanError = cekTontonan(perubahan);
  if (pesanError) {
    return NextResponse.json({ pesan: pesanError }, { status: 400 });
  }

  if (perubahan.judul) perubahan.judul = perubahan.judul.trim();
  Object.assign(item, perubahan);
  return NextResponse.json({ pesan: 'Data film berhasil diperbarui.', data: item });
}

// DELETE /api/tontonan/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  if (!cariTontonan(id)) return tidakDitemukan(id);

  hapusTontonan(id);
  return NextResponse.json({ pesan: `Film dengan ID ${id} berhasil dihapus.` });
}
