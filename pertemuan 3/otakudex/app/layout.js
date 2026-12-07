// app/layout.js  — Root Layout
import { Bebas_Neue, Plus_Jakarta_Sans, Noto_Sans_JP } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas' });
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' });
const notoJp = Noto_Sans_JP({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-noto-jp', preload: false });

export const metadata = {
  title: 'OtakuDex — Katalog Anime Pilihan',
  description: 'Katalog anime mini menggunakan Next.js 16 dan App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${bebas.variable} ${jakarta.variable} ${notoJp.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Navbar />

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>

        <footer className="border-t border-line bg-panel/60">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-500 sm:flex-row">
            <p>
              <span className="font-display text-lg tracking-wider text-white">
                Otaku<span className="text-sakura">Dex</span>
              </span>{' '}
              &copy; 2026 — Tugas Terstruktur Modul 3 Praktikum Web
            </p>
            <p className="font-jp text-xs text-slate-600">アニメを見よう ✦ Dibuat dengan Next.js 16</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
