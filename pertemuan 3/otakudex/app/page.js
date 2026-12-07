// app/page.js — Halaman Beranda (/)
import Link from 'next/link';
import Image from 'next/image';
import { daftarAnime, daftarGenre } from '@/data/anime';
import AnimeCard from '@/components/AnimeCard';

export default function HomePage() {
  const animePilihan = daftarAnime.slice(0, 6);
  const posterHero = [daftarAnime[1], daftarAnime[2], daftarAnime[3]];
  const jumlahOngoing = daftarAnime.filter((a) => a.status !== 'Tamat').length;

  return (
    <div className="space-y-20">
      {/* ===== HERO ===== */}
      <section className="speed-lines relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-panel via-ink to-[#1a0a14] p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sakura/30 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-60 w-60 rounded-full bg-neon/10 blur-[100px]" />

        <div className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-sakura/40 bg-sakura/10 px-3 py-1 text-xs font-semibold text-sakura">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sakura" />
              Katalog Anime Pilihan Mahasiswa
            </span>

            <h1 className="mt-5 font-display text-6xl leading-[0.9] tracking-wide text-white sm:text-7xl lg:text-8xl">
              Temukan
              <br />
              <span className="text-stroke">Anime</span>{' '}
              <span className="text-sakura">Favoritmu</span>
            </h1>

            <p className="mt-5 max-w-md text-slate-400">
              Dari bajak laut Topi Jerami sampai pemburu iblis bergergaji — jelajahi
              sinopsis, studio, dan genre anime terbaik dalam satu tempat.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/anime"
                className="rounded-xl bg-sakura px-6 py-3 text-sm font-bold text-white shadow-[5px_5px_0_0_var(--color-neon)] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_var(--color-neon)]"
              >
                Jelajahi Katalog
              </Link>
              <Link
                href="/jadwal"
                className="rounded-xl border border-line bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Jadwal Nobar
              </Link>
            </div>

            <dl className="mt-10 grid max-w-sm grid-cols-3 gap-4">
              {[
                { angka: daftarAnime.length, label: 'Judul' },
                { angka: daftarGenre.length - 1, label: 'Genre' },
                { angka: jumlahOngoing, label: 'On Going' },
              ].map((stat) => (
                <div key={stat.label} className="border-l-2 border-sakura pl-3">
                  <dt className="text-xs text-slate-500">{stat.label}</dt>
                  <dd className="font-display text-4xl text-white">{stat.angka}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Kolase poster melayang */}
          <div className="relative hidden h-[420px] lg:block">
            {posterHero.map((anime, i) => {
              const posisi = [
                'left-0 top-0 z-10 [--tilt:-6deg]',
                'right-0 top-28 z-30 [--tilt:5deg]',
                'left-6 bottom-0 z-20 [--tilt:-3deg]',
              ][i];
              return (
                <Link
                  key={anime.id}
                  href={`/anime/${anime.id}`}
                  style={{ animationDelay: `${i * 1.2}s` }}
                  className={`absolute ${posisi} w-64 animate-float overflow-hidden rounded-2xl border-2 border-white/10 shadow-2xl shadow-black/60 transition hover:z-40 hover:border-sakura`}
                >
                  <div className="relative aspect-video">
                    <Image
                      src={anime.gambar}
                      alt={anime.judul}
                      fill
                      loading="eager"
                      sizes="256px"
                      className="object-cover"
                    />
                  </div>
                  <div className="bg-ink/90 px-3 py-2 font-display text-lg tracking-wider text-white">
                    {anime.judul}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== MARQUEE JUDUL ===== */}
      <div className="-mx-6 -rotate-1 overflow-hidden border-y-2 border-neon bg-neon py-3 text-ink">
        <div className="flex w-max animate-marquee gap-8 font-display text-2xl tracking-widest">
          {[...daftarAnime, ...daftarAnime].map((anime, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              {anime.judul} <span className="text-sakura">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== REKOMENDASI ===== */}
      <section>
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sakura">Rekomendasi</p>
            <h2 className="font-display text-5xl tracking-wide text-white">Wajib Ditonton</h2>
          </div>
          <Link href="/anime" className="shrink-0 text-sm font-semibold text-slate-400 hover:text-white">
            Semua Anime &rarr;
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {animePilihan.map((anime, i) => (
            <AnimeCard key={anime.id} anime={anime} prioritas={i === 0} />
          ))}
        </div>
      </section>

      {/* ===== GENRE ===== */}
      <section className="rounded-3xl border border-line bg-panel p-8">
        <h2 className="font-display text-4xl tracking-wide text-white">Jelajah per Genre</h2>
        <p className="mt-1 text-sm text-slate-500">
          Gunakan filter di halaman katalog untuk menyaring anime berdasarkan genre.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {daftarGenre.slice(1).map((g) => (
            <Link
              key={g}
              href="/anime"
              className="rounded-full border border-line px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-sakura hover:bg-sakura/10 hover:text-white"
            >
              #{g}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
