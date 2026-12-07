// app/film/error.js - tampil otomatis jika pengambilan data gagal
'use client';

export default function ErrorFilm({ retry }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-10 text-center">
      <h1 className="font-judul text-2xl font-bold text-red-800">Gagal Memuat Film</h1>
      <p className="mt-2 text-sm text-red-700">
        Data dari Studio Ghibli API tidak dapat diambil. Periksa koneksi internet, lalu coba lagi.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-5 cursor-pointer rounded-lg bg-red-700 px-5 py-2 text-sm font-semibold text-white hover:bg-red-800"
      >
        Coba Lagi
      </button>
    </div>
  );
}
