// lib/ghibli.js - mengambil data dari API publik gratis Studio Ghibli
const URL_API = 'https://ghibliapi.vercel.app/films';

async function ambil(url) {
  // Dibatasi 15 detik agar halaman tidak menunggu terus jika internet bermasalah
  return fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(15000) });
}

export async function ambilSemuaFilm() {
  const res = await ambil(URL_API);
  if (!res.ok) throw new Error('Gagal mengambil daftar film.');
  return res.json();
}

// Hasilnya null jika film tidak ada
export async function ambilFilm(id) {
  const res = await ambil(`${URL_API}/${encodeURIComponent(id)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Gagal mengambil detail film.');
  return res.json();
}
