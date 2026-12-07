// app/inspirasi/[id]/page.js (Latihan 2)
import Link from 'next/link';
import { notFound } from 'next/navigation';

async function ambilResep(id) {
  // ID resep harus berupa angka, misalnya /inspirasi/abc langsung 404
  if (!/^\d+$/.test(id)) notFound();

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) notFound(); // resep tidak ada
  if (!res.ok) throw new Error('Gagal mengambil detail resep.'); // masuk ke error.js

  return res.json();
}

export default async function DetailResepPage({ params }) {
  const { id } = await params; // wajib await di Next.js 16
  const resep = await ambilResep(id);

  return (
    <article className="space-y-6">
      <Link href="/inspirasi" className="inline-block text-sm font-semibold text-stone-800 underline">
        &larr; Kembali ke Inspirasi Resep
      </Link>

      <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold text-stone-500">
          {resep.cuisine} | Rating: {resep.rating}
        </p>
        <h1 className="mt-1 text-2xl font-bold text-stone-900">{resep.name}</h1>
        <p className="mt-2 text-sm text-stone-600">
          Persiapan: {resep.prepTimeMinutes} menit | Memasak: {resep.cookTimeMinutes} menit |
          Porsi: {resep.servings} | Level: {resep.difficulty}
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <section>
            <h2 className="font-bold text-stone-900">Bahan ({resep.ingredients.length})</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-stone-700">
              {resep.ingredients.map((bahan, i) => (
                <li key={i}>{bahan}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-bold text-stone-900">Cara Membuat</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-stone-700">
              {resep.instructions.map((langkah, i) => (
                <li key={i}>{langkah}</li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </article>
  );
}
