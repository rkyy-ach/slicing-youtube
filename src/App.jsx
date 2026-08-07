import React, { useState } from 'react';
import Navbar from './components/Navbar';
import CategoryPills from './components/CategoryPills';
import VideoGrid from './components/VideoGrid';
import BottomNav from './components/BottomNav';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Semua');

  return (
    <div className="min-h-screen bg-neutral-900 text-white font-sans flex flex-col p-2">
      <Navbar />

      <main className="flex-1 overflow-y-auto px-1 py-10">
        <CategoryPills 
          activeCategory={activeCategory} 
          onSelectCategory={setActiveCategory} 
        />
        <VideoGrid />
      </main>

      <BottomNav />
    </div>
  );
}