"use client";

import Link from 'next/link';
import { Home, ArrowRight } from 'lucide-react';

export default function ProjectMaterialSuggestions() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase mb-3 block">Real World Applications</span>
          <h2 className="text-4xl font-bold tracking-tight mb-4">Used in Our Luxury Projects</h2>
          <p className="text-gray-600 text-lg max-w-2xl">See how these exact materials look when installed by our expert teams in real homes across the country.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1 */}
          <div className="group rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 bg-white">
            <div className="h-72 relative">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-out"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop")' }}
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                <Home size={16} /> Jubilee Hills Residency
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="font-bold text-xl mb-6">Materials Featured Here:</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                  <div>
                    <div className="font-bold text-sm">Italian Statuario Marble</div>
                    <div className="text-xs text-gray-500">Living Room Flooring</div>
                  </div>
                  <Link href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                  <div>
                    <div className="font-bold text-sm">Philips Hue Aurelle</div>
                    <div className="text-xs text-gray-500">Smart Ceiling Lighting</div>
                  </div>
                  <Link href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 bg-white">
            <div className="h-72 relative">
              <div 
                className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-out"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=2670&auto=format&fit=crop")' }}
              />
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2">
                <Home size={16} /> Whitefield Villa
              </div>
            </div>
            
            <div className="p-8">
              <h3 className="font-bold text-xl mb-6">Materials Featured Here:</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                  <div>
                    <div className="font-bold text-sm">Kohler Sensate Smart Faucet</div>
                    <div className="text-xs text-gray-500">Kitchen Island</div>
                  </div>
                  <Link href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl">
                  <div>
                    <div className="font-bold text-sm">Kajaria Eternity 800x1600</div>
                    <div className="text-xs text-gray-500">Kitchen Backsplash</div>
                  </div>
                  <Link href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
