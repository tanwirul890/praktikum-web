// app/anime/layout.js — Nested Layout
// Banner ini hanya muncul di /anime dan /anime/[id]
export default function AnimeLayout({ children }) {
  return (
    <section className="space-y-8">
      <div className="relative overflow-hidden rounded-2xl border border-sakura/30 bg-gradient-to-r from-sakura/15 via-panel to-panel px-6 py-5">
        <div className="absolute inset-y-0 left-0 w-1.5 bg-sakura" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <p className="font-display text-2xl tracking-wider text-white">
            📺 Zona <span className="text-sakura">Katalog</span>
          </p>
          <p className="text-sm text-slate-300">
            Tonton anime hanya di platform resmi berlisensi untuk mendukung para kreator & studio.
          </p>
        </div>
        <p className="mt-2 text-xs text-slate-500">
          Banner ini berasal dari Nested Layout (app/anime/layout.js), sehingga tetap muncul di
          halaman katalog maupun halaman detail anime.
        </p>
      </div>

      {children}
    </section>
  );
}
