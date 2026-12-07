// components/Navbar.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/anime', label: 'Katalog Anime' },
  { href: '/jadwal', label: 'Jadwal Nobar' },
  { href: '/tentang', label: 'Tentang' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  // Menu aktif: '/' harus sama persis, selain itu cukup diawali href-nya
  function cekAktif(href) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-2" onClick={() => setMenuTerbuka(false)}>
          <span className="flex h-9 w-9 -rotate-6 items-center justify-center rounded-lg bg-sakura font-display text-xl text-white shadow-[4px_4px_0_0_var(--color-neon)] transition group-hover:rotate-0">
            O
          </span>
          <span className="font-display text-2xl tracking-wider text-white">
            Otaku<span className="text-sakura">Dex</span>
          </span>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {daftarLink.map((item) => {
            const aktif = cekAktif(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${
                    aktif
                      ? 'bg-sakura text-white shadow-[0_0_24px_-4px_var(--color-sakura)]'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setMenuTerbuka((prev) => !prev)}
          className="flex h-10 w-10 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-line md:hidden"
          aria-label="Buka menu"
        >
          <span className={`h-0.5 w-5 bg-white transition ${menuTerbuka ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 bg-white transition ${menuTerbuka ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-5 bg-white transition ${menuTerbuka ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Menu mobile */}
      {menuTerbuka && (
        <ul className="space-y-1 border-t border-line px-6 py-4 md:hidden">
          {daftarLink.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setMenuTerbuka(false)}
                className={`block rounded-lg px-4 py-3 text-sm font-semibold ${
                  cekAktif(item.href) ? 'bg-sakura text-white' : 'text-slate-300 hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
