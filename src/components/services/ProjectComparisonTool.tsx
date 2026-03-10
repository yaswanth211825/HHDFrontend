"use client";

import { useState } from 'react';
import { Play, MapPin, Maximize, Check } from 'lucide-react';

export default function ProjectComparisonTool() {
  const [activeTab, setActiveTab] = useState<'specs' | 'video' | 'cost'>('specs');

  const project1 = {
    name: "Jubilee Hills Residence",
    location: "Hyderabad",
    sqft: "4,500 sq ft",
    cost: "₹ 1.2 Cr",
    costPerSqft: "₹ 2,666",
    videoBg: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop",
    features: ["Premium Tiles", "Teak Wood Main Door", "Modular Kitchen Included", "Smart Home Wiring"]
  };

  const project2 = {
    name: "Whitefield Villa",
    location: "Bangalore",
    sqft: "4,500 sq ft",
    cost: "₹ 95 Lakhs",
    costPerSqft: "₹ 2,111",
    videoBg: "https://images.unsplash.com/photo-1590382343242-45e0fb144a1b?q=80&w=2668&auto=format&fit=crop",
    features: ["Standard Granite", "Flush Doors", "Basic Kitchen Layout", "Standard Wiring"]
  };

  return (
    <section className="py-24 bg-neutral-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase mb-3 block">Transparency First</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">Compare Past Projects</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">See exactly where your money goes. Compare two similarly sized homes to understand how material choices impact the final budget.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-200">
          
          {/* Tabs */}
          <div className="flex border-b border-gray-200 bg-gray-50 overflow-x-auto hide-scrollbar">
            {['specs', 'video', 'cost'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`flex-1 min-w-[120px] py-4 md:py-6 text-sm md:text-base font-bold uppercase tracking-wider transition-colors ${
                  activeTab === tab ? 'bg-white text-black border-b-2 border-yellow-500' : 'text-gray-400 hover:text-gray-700 hover:bg-gray-100/50'
                }`}
              >
                Compare {tab}
              </button>
            ))}
          </div>

          {/* Setup the Side-by-side grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200 relative min-h-[500px]">
            {/* VS Badge */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg z-10 border-4 border-white hidden md:flex">
              VS
            </div>

            {/* Project 1 Column */}
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-black mb-2">{project1.name}</h3>
              <div className="flex items-center gap-4 text-gray-500 text-sm mb-8">
                <span className="flex items-center gap-1"><MapPin size={16}/> {project1.location}</span>
                <span className="flex items-center gap-1"><Maximize size={16}/> {project1.sqft}</span>
              </div>

              {activeTab === 'specs' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg text-gray-900 mb-4">Material Choices</h4>
                  {project1.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-700 bg-gray-50 py-3 px-4 rounded-xl border border-gray-100">
                      <div className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'video' && (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden group cursor-pointer border border-gray-200">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project1.videoBg})` }}></div>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform">
                      <Play className="text-white ml-1" fill="white" size={24} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'cost' && (
                <div className="text-center py-10">
                  <div className="text-gray-500 font-semibold tracking-widest uppercase text-sm mb-2">Total Project Cost</div>
                  <div className="text-5xl font-black text-black mb-6">{project1.cost}</div>
                  <div className="inline-block bg-gray-100 text-gray-700 px-6 py-2 rounded-full font-semibold">
                    {project1.costPerSqft} / sqft
                  </div>
                </div>
              )}
            </div>

            {/* Project 2 Column */}
            <div className="p-8 md:p-12 bg-gray-50/50">
              <h3 className="text-2xl font-bold text-black mb-2">{project2.name}</h3>
              <div className="flex items-center gap-4 text-gray-500 text-sm mb-8">
                <span className="flex items-center gap-1"><MapPin size={16}/> {project2.location}</span>
                <span className="flex items-center gap-1"><Maximize size={16}/> {project2.sqft}</span>
              </div>

              {activeTab === 'specs' && (
                <div className="space-y-4">
                  <h4 className="font-semibold text-lg text-gray-900 mb-4">Material Choices</h4>
                  {project2.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-3 text-gray-600 bg-white py-3 px-4 rounded-xl border border-gray-200">
                      <div className="w-5 h-5 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center shrink-0">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'video' && (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden group cursor-pointer border border-gray-200">
                  <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${project2.videoBg})` }}></div>
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 transition-transform">
                      <Play className="text-white ml-1" fill="white" size={24} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'cost' && (
                <div className="text-center py-10">
                  <div className="text-gray-500 font-semibold tracking-widest uppercase text-sm mb-2">Total Project Cost</div>
                  <div className="text-5xl font-black text-black mb-6">{project2.cost}</div>
                  <div className="inline-block bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-full font-semibold shadow-sm">
                    {project2.costPerSqft} / sqft
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
