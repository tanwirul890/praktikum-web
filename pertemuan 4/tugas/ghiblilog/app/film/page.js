// app/film/page.js - Katalog Film (/film), Server Component
import Link from 'next/link';
import Image from 'next/image';
import { ambilSemuaFilm } from '@/lib/ghibli';

export const metadata = { title: 'Katalog Film - GhibliLog' };

export default async function KatalogFilmPage() {
  const daftarFilm = await ambilSemuaFilm();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-judul text-4xl font-bold text-hutan">Katalog Film</h1>
        <p className="mt-1 text-lumut">
          {daftarFilm.length} film Studio Ghibli, data dari ghibliapi.vercel.app.
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {daftarFilm.map((film) => (
          <li key={film.id}>
            <Link href={`/film/${film.id}`} className="group block">
              <Image
                src={film.image}
                alt={`Poster ${film.title}`}
                width={600}
                height={900}
                unoptimized
                className="aspect-[2/3] w-full rounded-xl border border-garis bg-garis object-cover transition group-hover:-translate-y-1 group-hover:shadow-lg"
              />
              <h2 className="mt-2 font-judul text-lg leading-tight font-bold text-hutan">
                {film.title}
              </h2>
              <p className="text-sm text-lumut">
                {film.release_date} &middot; Skor {film.rt_score}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
