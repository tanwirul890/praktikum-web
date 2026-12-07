// app/layout.js
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'GhibliLog - Katalog Film Studio Ghibli',
  description: 'Tugas Terstruktur Modul 4: Data Fetching dan Route Handlers.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-krem text-tinta">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>
        <footer className="border-t border-garis py-5 text-center text-sm text-lumut">
          GhibliLog &copy; 2026 - Tugas Terstruktur Modul 4 Praktikum Web
        </footer>
      </body>
    </html>
  );
}
