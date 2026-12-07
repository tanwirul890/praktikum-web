// app/inspirasi/[id]/not-found.js (Latihan 2)
import Link from 'next/link';

export default function ResepTidakDitemukan() {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-10 text-center">
      <p className="text-4xl font-bold text-stone-900">404</p>
      <h1 className="mt-2 text-lg font-bold text-stone-900">Resep Tidak Ditemukan</h1>
      <p className="mt-1 text-sm text-stone-600">
        Resep dengan ID tersebut tidak ada di DummyJSON.
      </p>
      <Link
        href="/inspirasi"
        className="mt-5 inline-block rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
      >
        Kembali ke Inspirasi Resep
      </Link>
    </div>
  );
}
