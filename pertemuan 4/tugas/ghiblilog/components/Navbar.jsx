// components/Navbar.jsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Daftar Tontonan' },
  { href: '/film', label: 'Katalog Film' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-hutan text-kertas">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="font-judul text-2xl font-bold">
          Ghibli<span className="text-matahari">Log</span>
        </Link>
        <ul className="flex gap-2">
          {daftarLink.map((item) => {
            const aktif = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block rounded-full px-4 py-2 text-sm font-semibold transition ${
                    aktif ? 'bg-matahari text-tinta' : 'hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
