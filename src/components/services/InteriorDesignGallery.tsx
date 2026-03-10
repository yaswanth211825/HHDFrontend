"use client";

import Link from 'next/link';

export default function InteriorDesignGallery() {
  const images = [
    { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop", label: "Living Rooms" },
    { src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2670&auto=format&fit=crop", label: "Modular Kitchens" },
    { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2670&auto=format&fit=crop", label: "Dining Areas" },
    { src: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=2674&auto=format&fit=crop", label: "Bathrooms" },
    { src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2670&auto=format&fit=crop", label: "Master Bedrooms" },
  ];

  return (
    <section id="interior" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase mb-3 block">Finishing Touches</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Premium Interior Designs</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">We don't just build the shell; we craft the soul of the house. Custom woodwork, imported tiles, and smart lighting.</p>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar">
          {images.map((img, idx) => (
            <div key={idx} className="shrink-0 w-80 md:w-[400px] h-[500px] relative rounded-3xl overflow-hidden snap-center group">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700 ease-in-out" 
                style={{ backgroundImage: `url(${img.src})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                <h3 className="text-2xl font-bold mb-2">{img.label}</h3>
                <Link href="#" className="opacity-0 group-hover:opacity-100 text-yellow-500 font-semibold text-sm transition-opacity flex items-center gap-2">
                  View Gallery <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
