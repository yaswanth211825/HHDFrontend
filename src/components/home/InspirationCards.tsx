"use client";

import Link from 'next/link';
import { ArrowUpRight, MapPin, Maximize, Home } from 'lucide-react';

export default function InspirationCards() {
  const projects = [
    {
      id: 1,
      location: "Jubilee Hills, Hyderabad",
      plotSize: "4000 sq ft",
      style: "Ultra-Modern Minimalist",
      image: "https://images.unsplash.com/photo-1628012198051-9304625b31f7?q=80&w=2674&auto=format&fit=crop"
    },
    {
      id: 2,
      location: "Whitefield, Bangalore",
      plotSize: "2400 sq ft",
      style: "Contemporary Villa",
      image: "https://images.unsplash.com/photo-1590382343242-45e0fb144a1b?q=80&w=2668&auto=format&fit=crop"
    },
    {
      id: 3,
      location: "ECR, Chennai",
      plotSize: "5000 sq ft",
      style: "Tropical Beach House",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Explore Home Concepts</h2>
            <p className="text-gray-600 text-lg max-w-2xl">Find inspiration from our completed projects. See exactly what we can build for you with transparent specifications.</p>
          </div>
          <Link href="/services#projects" className="shrink-0 bg-black text-white px-6 py-3 rounded-full hover:bg-neutral-800 transition-colors hidden sm:block">
            View All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative h-80 w-full overflow-hidden rounded-2xl mb-6 shadow-sm">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
              </div>
              
              <div className="px-2">
                <h3 className="text-xl font-bold mb-4 group-hover:text-yellow-600 transition-colors">{project.style}</h3>
                
                <div className="space-y-2 mb-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-gray-400" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Maximize size={16} className="text-gray-400" />
                    <span>{project.plotSize}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Home size={16} className="text-gray-400" />
                    <span>Turnkey Construction</span>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-black font-semibold uppercase tracking-wider text-sm hover:text-yellow-600 transition-colors group-hover:gap-3">
                  Building Similar Home <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
