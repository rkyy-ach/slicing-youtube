import React from 'react';

const categories = [
  'Semua', 'Musik', 'Gaming', 'Live', 'Cofing', 'Podcas', 
  'Desain Web', 'SepakBola', 'Beritta', 'Teknolofi'
];

export default function CategoryPills({ activeCategory, onSelectCategory }) {
  return (
    <div className="flex gap-6 overflow-x-auto pb-1 pt-6 scrollbar-none ml-2">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          className={`px-1 py-4 text-xs rounded-none whitespace-nowrap cursor-pointer ${
            activeCategory === cat
              ? 'bg-white text-black font-normal'
              : 'bg-neutral-800 text-white hover:bg-neutral-700'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}