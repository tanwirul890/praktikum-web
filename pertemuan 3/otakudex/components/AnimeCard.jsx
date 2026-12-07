// components/AnimeCard.jsx
// Komponen biasa (tanpa 'use client'), bisa dipakai di Server maupun Client Component
import Link from 'next/link';
import Image from 'next/image';

export default function AnimeCard({ anime, prioritas = false }) {
  return (
    <Link
      href={`/anime/${anime.id}`}
      style={{ '--aksen': anime.aksen }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-[var(--aksen)] hover:shadow-[0_20px_50px_-20px_var(--aksen)]"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={anime.gambar}
          alt={`Key visual ${anime.judul}`}
          fill
          loading={prioritas ? 'eager' : 'lazy'}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
        <span
          className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide backdrop-blur ${
            anime.status === 'Tamat' ? 'bg-slate-900/70 text-slate-300' : 'bg-emerald-500/90 text-emerald-950'
          }`}
        >
          {anime.status === 'Tamat' ? 'Tamat' : '● On Going'}
        </span>
      </div>

      <div className="relative -mt-8 flex flex-1 flex-col p-5">
        <p className="font-jp text-xs text-[var(--aksen)]">{anime.judulJepang}</p>
        <h3 className="mt-1 font-display text-3xl leading-none tracking-wide text-white">
          {anime.judul}
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          {anime.studio} &middot; {anime.tahun}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {anime.genre.map((g) => (
            <span
              key={g}
              className="rounded-md border border-line bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-300"
            >
              {g}
            </span>
          ))}
        </div>

        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[var(--aksen)]">
          Lihat Detail
          <span className="transition group-hover:translate-x-1">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}
