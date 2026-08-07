import React from 'react';
import { Home, Compass, Tv2, Library } from 'lucide-react';

export default function BottomNav() {
  return (
    <nav className="md:hidden flex justify-between items-center bg-neutral-900 border-t border-neutral-800 py-6 px-2 sticky bottom-0 z-50">
      <button className="flex flex-col items-center gap-3 text-white">
        <Home size={14} />
        <span className="text-[14px]">Berannda</span>
      </button>
      <button className="flex flex-col items-center gap-0 text-neutral-400">
        <Compass size={26} />
        <span className="text-[8px]">Jelajah</span>
      </button>
      <button className="flex flex-col items-center gap-4 text-neutral-400">
        <Tv2 size={12} />
        <span className="text-[12px]">Subskripsi</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-neutral-400">
        <Library size={30} />
        <span className="text-[9px]">Koleksi</span>
      </button>
    </nav>
  );
}