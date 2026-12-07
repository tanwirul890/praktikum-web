// app/not-found.js — Halaman 404 custom
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="speed-lines relative overflow-hidden rounded-3xl border border-line bg-panel px-6 py-20 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sakura/20 blur-[100px]" />

      <div className="relative">
        <p className="font-display text-[9rem] leading-none tracking-wider text-white sm:text-[12rem]">
          4<span className="text-sakura">0</span>4
        </p>
        <p className="font-jp text-lg text-sakura">見つかりません…</p>
        <h1 className="mt-4 font-display text-4xl tracking-wide text-white">
          Halaman atau Anime Tidak Ditemukan
        </h1>
        <p className="mx-auto mt-2 max-w-md text-slate-400">
          Sepertinya kamu tersesat di dimensi lain. Alamat yang kamu buka tidak ada, atau anime
          yang dicari belum masuk katalog.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/anime"
            className="rounded-xl bg-sakura px-6 py-3 text-sm font-bold text-white shadow-[5px_5px_0_0_var(--color-neon)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_var(--color-neon)]"
          >
            Kembali ke Katalog
          </Link>
          <Link
            href="/"
            className="rounded-xl border border-line bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
