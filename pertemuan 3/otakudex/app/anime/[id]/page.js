// app/anime/[id]/page.js — Dynamic Route (/anime/one-piece, /anime/berserk, ...)
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { daftarAnime } from '@/data/anime';
import TombolFavorit from '@/components/TombolFavorit';
import AnimeCard from '@/components/AnimeCard';

export function generateStaticParams() {
  return daftarAnime.map((anime) => ({ id: anime.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const anime = daftarAnime.find((item) => item.id === id);
  return { title: anime ? `${anime.judul} — OtakuDex` : 'Anime Tidak Ditemukan — OtakuDex' };
}

export default async function DetailAnimePage({ params }) {
  // Next.js 16: params adalah Promise, wajib di-await
  const { id } = await params;
  const anime = daftarAnime.find((item) => item.id === id);

  if (!anime) {
    notFound();
  }

  // Rekomendasi: anime lain yang punya minimal 1 genre sama
  const serupa = daftarAnime
    .filter((a) => a.id !== anime.id && a.genre.some((g) => anime.genre.includes(g)))
    .slice(0, 3);

  const info = [
    { label: 'Studio', nilai: anime.studio },
    { label: 'Kreator', nilai: anime.kreator },
    { label: 'Tahun Rilis', nilai: anime.tahun },
    { label: 'Status', nilai: anime.status },
  ];

  return (
    <div className="space-y-12" style={{ '--aksen': anime.aksen }}>
      <Link href="/anime" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white">
        &larr; Kembali ke Katalog
      </Link>

      <article className="overflow-hidden rounded-3xl border border-line bg-panel">
        {/* Banner gambar */}
        <div className="relative aspect-[16/9] max-h-[460px] w-full sm:aspect-[21/9]">
          <Image
            src={anime.gambar}
            alt={`Key visual ${anime.judul}`}
            fill
            loading="eager"
            sizes="(max-width: 1152px) 100vw, 1152px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
            <div className="flex flex-wrap gap-2">
              {anime.genre.map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-[var(--aksen)] px-3 py-1 text-xs font-bold text-ink"
                >
                  {g}
                </span>
              ))}
            </div>
            <p className="mt-3 font-jp text-sm text-[var(--aksen)]">{anime.judulJepang}</p>
            <h1 className="font-display text-6xl leading-none tracking-wide text-white drop-shadow-lg sm:text-8xl">
              {anime.judul}
            </h1>
          </div>
        </div>

        {/* Konten */}
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_280px]">
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-3xl tracking-wide text-white">Sinopsis</h2>
              <p className="mt-3 text-lg leading-relaxed text-slate-300">{anime.sinopsis}</p>
            </div>

            <div className="border-t border-line pt-8">
              <TombolFavorit judulAnime={anime.judul} aksen={anime.aksen} />
            </div>
          </div>

          <dl className="h-fit divide-y divide-line rounded-2xl border border-line bg-ink/60">
            {info.map((item) => (
              <div key={item.label} className="flex items-center justify-between gap-4 px-5 py-4">
                <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  {item.label}
                </dt>
                <dd className="text-right text-sm font-semibold text-white">{item.nilai}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>

      {serupa.length > 0 && (
        <section>
          <h2 className="mb-6 font-display text-4xl tracking-wide text-white">
            Anime <span className="text-[var(--aksen)]">Serupa</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {serupa.map((a) => (
              <AnimeCard key={a.id} anime={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
