"use client";

import Link from 'next/link';
import { MapPin, Maximize, Home, ArrowUpRight } from 'lucide-react';

export default function SimilarProjects() {
  const projects = [
    {
      id: 1,
      title: "The Glass House",
      location: "Banjara Hills, Hyderabad",
      plotSize: "5000 sq ft",
      floors: "G + 2",
      image: "https://images.unsplash.com/photo-1628012198051-9304625b31f7?q=80&w=2674&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Modern Courtyard Villa",
      location: "Gachibowli, Hyderabad",
      plotSize: "3200 sq ft",
      floors: "G + 1",
      image: "https://images.unsplash.com/photo-1590382343242-45e0fb144a1b?q=80&w=2668&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Minimalist Townhome",
      location: "Anna Nagar, Chennai",
      plotSize: "2400 sq ft",
      floors: "G + 3 (Rentals)",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase mb-3 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-4">Homes We've Built</h2>
            <p className="text-gray-600 text-lg max-w-2xl">Projects matching your specifications. Submit your requirements above to refine results.</p>
          </div>
          <Link href="/projects" className="shrink-0 font-semibold border-2 border-black text-black px-6 py-3 rounded-full hover:bg-black hover:text-white transition-colors">
            Explore All Projects
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
              <div className="relative h-64 w-full overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-4 group-hover:text-yellow-600 transition-colors">{project.title}</h3>
                
                <div className="space-y-3 mb-6 flex flex-wrap gap-2 text-sm">
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full flex items-center gap-1">
                    <MapPin size={14} /> {project.location}
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full flex items-center gap-1">
                    <Maximize size={14} /> {project.plotSize}
                  </span>
                  <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full flex items-center gap-1">
                    <Home size={14} /> {project.floors}
                  </span>
                </div>

                <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-500">Turnkey Construction</span>
                  <button className="flex items-center justify-center w-10 h-10 rounded-full bg-black text-white group-hover:bg-yellow-500 group-hover:text-black transition-colors">
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
