'use client';

import Link from 'next/link';

interface NavbarProps {
  showStats?: boolean;
  streak?: number;
  xp?: number;
  hearts?: number;
}

export default function Navbar({ showStats = false, streak = 0, xp = 0, hearts = 5 }: NavbarProps) {
  return (
    <nav className="flex justify-between items-center px-4 md:px-8 py-4 bg-white border-b border-[#e0e0e0] sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2">
        <span className="text-3xl">🌍</span>
        <span className="text-2xl font-extrabold text-black">Triolingo</span>
      </Link>

      {showStats && (
        <div className="flex gap-4 md:gap-6 text-black">
          <div className="flex items-center gap-1 font-bold">
            <span className="text-xl">🔥</span>
            <span>{streak}</span>
          </div>
          <div className="flex items-center gap-1 font-bold">
            <span className="text-xl">💎</span>
            <span>{xp}</span>
          </div>
          <div className="flex items-center gap-1 font-bold">
            <span className="text-xl">❤️</span>
            <span>{hearts}</span>
          </div>
        </div>
      )}
    </nav>
  );
}
