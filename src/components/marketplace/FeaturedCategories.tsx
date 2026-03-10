"use client";

import Link from 'next/link';

export default function FeaturedCategories() {
  const categories = [
    { name: "Premium Lighting", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2670&auto=format&fit=crop", span: "col-span-1 md:col-span-2 row-span-2" },
    { name: "Italian Tiles", image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2670&auto=format&fit=crop", span: "col-span-1 row-span-1" },
    { name: "Designer Fans", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=2574&auto=format&fit=crop", span: "col-span-1 row-span-1" },
    { name: "Luxury Furniture", image: "https://images.unsplash.com/photo-1540574163026-643ea20d25b5?q=80&w=2670&auto=format&fit=crop", span: "col-span-1 md:col-span-2 row-span-1" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold tracking-tight mb-10 text-neutral-900 border-b border-gray-200 pb-4">Featured Categories</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:h-[600px]">
          {categories.map((cat, idx) => (
            <div key={idx} className={`relative rounded-3xl overflow-hidden group border border-gray-100 min-h-[250px] ${cat.span}`}>
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-in-out"
                style={{ backgroundImage: `url(${cat.image})` }}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-md">{cat.name}</h3>
                <Link 
                  href="#" 
                  className="bg-white/20 backdrop-blur-md text-white border border-white/40 px-6 py-2 rounded-full font-semibold w-max hover:bg-white hover:text-black transition-all"
                >
                  Explore Category
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
