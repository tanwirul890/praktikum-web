// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="rounded-xl border border-garis bg-kertas p-12 text-center">
      <p className="font-judul text-6xl font-bold text-matahari">404</p>
      <h1 className="mt-3 font-judul text-2xl font-bold text-hutan">
        Halaman atau Film Tidak Ditemukan
      </h1>
      <Link
        href="/film"
        className="mt-6 inline-block rounded-lg bg-hutan px-5 py-2 text-sm font-semibold text-kertas"
      >
        Ke Katalog Film
      </Link>
    </div>
  );
}
