import React from 'react';
import { Search, Mic, Video, Bell } from 'lucide-react';
import logoUrl from '../assets/youtube_5968852.png';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-neutral-900 flex items-center justify-between px-1 h-20 border-b border-neutral-800">
      <div className="flex items-center gap-6 cursor-pointer ml-1">
        <img src={logoUrl} alt="YouTube Logo" className="h-10 w-auto" />
        <span className="font-bold text-base tracking-tighter">You Tube</span>
      </div>

      <div className="flex items-center gap-1 flex-1 max-w-2xl mx-1 justify-center">
        <div className="flex items-center w-full max-w-md">
          <div className="flex items-center w-full bg-neutral-950 border border-neutral-700 rounded-l-md px-1 py-4">
            <input 
              type="text" 
              placeholder="Cari..." 
              className="w-full bg-transparent outline-none text-xs placeholder-neutral-500"
            />
          </div>
          <button className="bg-neutral-800 border border-l-0 border-neutral-700 rounded-r-md px-2 py-4 hover:bg-neutral-700 cursor-pointer">
            <Search size={14} />
          </button>
        </div>
        <button className="p-5 bg-neutral-800 hover:bg-neutral-700 rounded-lg cursor-pointer hidden md:block ml-4">
          <Mic size={18} />
        </button>
      </div>

      <div className="flex items-center gap-6 mr-1">
        <button className="p-1 hover:bg-neutral-800 rounded cursor-pointer hidden sm:block">
          <Video size={28} />
        </button>
        <button className="p-4 hover:bg-neutral-800 rounded-full cursor-pointer">
          <Bell size={12} />
        </button>
        <div className="w-12 h-6 rounded-sm bg-neutral-700 ml-5 cursor-pointer"></div>
      </div>
    </header>
  );
}