// app/jadwal/page.js — Halaman statis (/jadwal)
import Link from 'next/link';
import Image from 'next/image';
import { daftarAnime } from '@/data/anime';

export const metadata = {
  title: 'Jadwal Nobar — OtakuDex',
};

// Jadwal nonton bareng (nobar) klub anime kampus — data contoh
const jadwalNobar = [
  { hari: 'Senin', jam: '19.00', animeId: 'one-piece', ruang: 'Aula Lt. 2' },
  { hari: 'Selasa', jam: '19.30', animeId: 'dandadan', ruang: 'Lab Multimedia' },
  { hari: 'Rabu', jam: '19.00', animeId: 'demon-slayer', ruang: 'Aula Lt. 2' },
  { hari: 'Kamis', jam: '20.00', animeId: 'chainsaw-man', ruang: 'Ruang Himpunan' },
  { hari: 'Jumat', jam: '19.00', animeId: 'gachiakuta', ruang: 'Lab Multimedia' },
  { hari: 'Sabtu', jam: '15.00', animeId: 'vinland-saga', ruang: 'Aula Lt. 2' },
];

export default function JadwalPage() {
  return (
    <div className="space-y-10">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-sakura">Klub Anime Kampus</p>
        <h1 className="font-display text-6xl tracking-wide text-white">Jadwal Nobar Mingguan</h1>
        <p className="mt-3 text-slate-400">
          Nonton bareng episode terbaru setiap malam bersama anggota klub. Gratis, cukup bawa
          camilan dan semangat!
        </p>
      </div>

      <ol className="relative space-y-4 border-l-2 border-dashed border-line pl-8">
        {jadwalNobar.map((jadwal) => {
          const anime = daftarAnime.find((a) => a.id === jadwal.animeId);
          return (
            <li key={jadwal.hari} className="relative" style={{ '--aksen': anime.aksen }}>
              <span className="absolute -left-[41px] top-6 h-4 w-4 rounded-full border-4 border-ink bg-[var(--aksen)]" />
              <Link
                href={`/anime/${anime.id}`}
                className="group flex items-center gap-5 overflow-hidden rounded-2xl border border-line bg-panel p-3 pr-6 transition hover:border-[var(--aksen)]"
              >
                <div className="relative hidden aspect-video w-40 shrink-0 overflow-hidden rounded-xl sm:block">
                  <Image
                    src={anime.gambar}
                    alt={anime.judul}
                    fill
                    sizes="160px"
                    className="object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="w-20 shrink-0 text-center sm:w-24">
                  <p className="font-display text-3xl leading-none tracking-wide text-[var(--aksen)]">
                    {jadwal.hari}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{jadwal.jam} WIB</p>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-2xl tracking-wide text-white">{anime.judul}</p>
                  <p className="text-xs text-slate-500">📍 {jadwal.ruang}</p>
                </div>
                <span className="hidden text-slate-600 transition group-hover:translate-x-1 group-hover:text-white sm:block">
                  &rarr;
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="rounded-2xl border border-neon/30 bg-neon/5 p-5 text-sm text-slate-300">
        <strong className="text-neon">Minggu libur!</strong> Gunakan untuk maraton anime yang
        sudah tamat di <Link href="/anime" className="font-semibold text-white underline">katalog</Link>.
      </div>
    </div>
  );
}
