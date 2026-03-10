"use client";

import Link from 'next/link';

export default function SecondaryNavMkt() {
  const categories = [
    "Lighting", "Fans", "Curtains", "Tiles", "Furniture", "Construction Materials", "Imported"
  ];

  return (
    <div className="bg-neutral-900 border-b border-black text-white sticky top-20 z-40 overflow-x-auto shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-start md:justify-center gap-8 min-w-max">
        {categories.map((cat) => (
          <Link 
            key={cat} 
            href={`#`}
            className="text-sm font-semibold tracking-wide whitespace-nowrap text-gray-400 hover:text-white transition-colors"
          >
            {cat}
          </Link>
        ))}
      </div>
    </div>
  );
}
