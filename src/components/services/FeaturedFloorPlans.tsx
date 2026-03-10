"use client";

import { Eye, Download, ArrowUpRight } from 'lucide-react';

export default function FeaturedFloorPlans() {
  const plans = [
    {
      id: 1,
      title: "Compact Urban Villa",
      dimensions: "30x40 ft (1200 sqft)",
      beds: "3 BHK",
      floors: "G + 1",
      image: "https://images.unsplash.com/photo-1541888086225-f674bd2584ee?q=80&w=2600&auto=format&fit=crop" // Used reliable unsplash placeholder
    },
    {
      id: 2,
      title: "Spacious Joint Family",
      dimensions: "40x60 ft (2400 sqft)",
      beds: "5 BHK + Home Theater",
      floors: "G + 2",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2662&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Rental Yield Model",
      dimensions: "30x50 ft (1500 sqft)",
      beds: "2 BHK x 3 Units",
      floors: "G + 3",
      image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=2574&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "Luxury Farmhouse",
      dimensions: "100x100 ft (10000 sqft)",
      beds: "6 BHK + Pool",
      floors: "Ground Floor",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
    }
  ];

  return (
    <section id="floor-plans" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-500 font-semibold tracking-wider text-sm uppercase mb-3 block">Architectural Intelligence</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Featured Floor Plans</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Vastu-compliant, space-optimized layouts designed by top architects.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div key={plan.id} className="group bg-neutral-900 rounded-2xl overflow-hidden border border-white/10 hover:border-yellow-500/50 transition-colors">
              <div className="h-64 relative bg-white/5 overflow-hidden flex items-center justify-center p-4">
                <div 
                  className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-40 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  style={{ backgroundImage: `url(${plan.image})`, filter: 'grayscale(100%)' }}
                />
                
                {/* Floating Actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3">
                  <button className="bg-white text-black px-6 py-2 rounded-full font-semibold flex items-center gap-2 hover:bg-yellow-500 transition-colors">
                    <Eye size={16} /> View Plan
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold mb-3">{plan.title}</h3>
                <div className="space-y-2 text-sm text-gray-400">
                  <div className="flex justify-between">
                    <span>Plot:</span>
                    <span className="text-white font-medium">{plan.dimensions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rooms:</span>
                    <span className="text-white font-medium">{plan.beds}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Floors:</span>
                    <span className="text-white font-medium">{plan.floors}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a href="/playground" className="inline-flex items-center gap-2 text-yellow-500 hover:text-yellow-400 font-semibold border-b border-yellow-500 pb-1 hover:border-yellow-400 transition-colors">
            Have a custom idea? Design it in our playground <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
