// lib/validasi.js
export const DAFTAR_STATUS = ['Belum Ditonton', 'Sedang Ditonton', 'Selesai'];

// Memeriksa field yang dikirim. Hasilnya pesan error, atau null jika semua valid.
export function cekTontonan(data) {
  if (data.judul !== undefined) {
    if (typeof data.judul !== 'string' || data.judul.trim() === '') {
      return 'Judul film wajib diisi.';
    }
    if (data.judul.length > 100) return 'Judul film maksimal 100 karakter.';
  }
  if (data.tahun !== undefined) {
    if (!Number.isInteger(data.tahun) || data.tahun < 1900 || data.tahun > 2100) {
      return 'Tahun harus berupa angka antara 1900 sampai 2100.';
    }
  }
  if (data.status !== undefined && !DAFTAR_STATUS.includes(data.status)) {
    return `Status harus salah satu dari: ${DAFTAR_STATUS.join(', ')}.`;
  }
  if (data.rating !== undefined) {
    if (!Number.isInteger(data.rating) || data.rating < 0 || data.rating > 5) {
      return 'Rating harus berupa angka bulat 0 sampai 5.';
    }
  }
  return null;
}

// Membaca body JSON. Hasilnya null jika formatnya salah atau bukan objek.
export async function bacaBody(request) {
  try {
    const body = await request.json();
    const objek = typeof body === 'object' && body !== null && !Array.isArray(body);
    return objek ? body : null;
  } catch {
    return null;
  }
}
