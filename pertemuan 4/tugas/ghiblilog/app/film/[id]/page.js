// app/film/[id]/page.js - Detail Film, Server Component
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ambilFilm } from '@/lib/ghibli';
import TombolTambah from '@/components/TombolTambah';

export default async function DetailFilmPage({ params }) {
  const { id } = await params; // di Next.js 16 params adalah Promise
  const film = await ambilFilm(id);

  if (!film) notFound();

  const info = [
    ['Sutradara', film.director],
    ['Produser', film.producer],
    ['Tahun rilis', film.release_date],
    ['Durasi', `${film.running_time} menit`],
    ['Skor', `${film.rt_score} / 100`],
  ];

  return (
    <div className="space-y-6">
      <Link href="/film" className="inline-block text-sm font-semibold text-hutan underline">
        &larr; Kembali ke Katalog
      </Link>

      <article className="grid gap-8 rounded-xl border border-garis bg-kertas p-6 md:grid-cols-[260px_1fr]">
        <Image
          src={film.image}
          alt={`Poster ${film.title}`}
          width={600}
          height={900}
          unoptimized
          className="w-full rounded-lg bg-garis"
        />
        <div>
          <p className="text-lumut">{film.original_title}</p>
          <h1 className="font-judul text-4xl font-bold text-hutan">{film.title}</h1>
          <p className="mt-4 leading-relaxed">{film.description}</p>

          <dl className="mt-6 mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {info.map(([label, nilai]) => (
              <div key={label}>
                <dt className="text-sm text-lumut">{label}</dt>
                <dd className="font-semibold">{nilai}</dd>
              </div>
            ))}
          </dl>

          <TombolTambah judul={film.title} tahun={Number(film.release_date)} />
        </div>
      </article>
    </div>
  );
}
