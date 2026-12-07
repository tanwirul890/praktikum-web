// app/film/loading.js - tampil otomatis selama data film diambil
export default function LoadingFilm() {
  return (
    <div className="space-y-6">
      <p className="animate-pulse font-semibold text-lumut">
        Sedang mengambil data film dari Studio Ghibli API...
      </p>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n} className="aspect-[2/3] animate-pulse rounded-xl bg-garis" />
        ))}
      </div>
    </div>
  );
}
