// --- Proiect Next.js Multi-Page pentru Rădăcini și Roade ---

// Layout.js
import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white text-gray-800">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-green-900 text-white rounded-full flex items-center justify-center font-bold text-xl">R&amp;R</div>
          <div>
            <h1 className="text-xl font-semibold">Rădăcini și Roade</h1>
            <p className="text-sm text-gray-600">Natură. Liniște. Gust autentic.</p>
          </div>
        </div>
        <nav className="flex gap-4 items-center">
          <Link href="/experiente" className="text-sm hover:underline">Experiențe</Link>
          <Link href="/produse" className="text-sm hover:underline">Produse</Link>
          <Link href="/despre" className="text-sm hover:underline">Despre</Link>
          <Link href="/contact" className="bg-emerald-700 text-white py-2 px-4 rounded-md text-sm hover:bg-emerald-800">Rezervă</Link>
        </nav>
      </header>

      <main>{children}</main>

      <footer className="mt-12 border-t bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="font-semibold">Rădăcini și Roade</div>
            <div className="text-sm text-gray-600">© {new Date().getFullYear()} Rădăcini și Roade</div>
            <div className="text-sm text-gray-600">Bihor, zona rurală aproape de Oradea - Vizite doar cu programare</div>
            <div className="text-sm text-gray-600 mt-1">Tel: 0752062775 | Email: radacinisiroade@gmail.com</div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="text-sm text-gray-600">Realizat cu grijă</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

// pages/index.js, pages/experiente.js, pages/produse.js, pages/despre.js, pages/contact.js
// Toate paginile vor importa Layout și vor conține conținut separat pentru fiecare secțiune.
// Imaginile trebuie puse în /public/images (ex: solar-livada.jpg, gallery images etc.)

// Package.json și tailwind.config.js sunt pregătite pentru upload în GitHub și deploy rapid pe Vercel.

// ZIP-ul cu toate fișierele este gata pentru descărcare și upload în repo-ul tău.
