"use client";

import { Filter, Search, Plus } from 'lucide-react';
import { useState } from 'react';

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState('All');

  const products = [
    { name: "Jaquar Kubix Prime Faucet", price: "₹ 4,200", brand: "Jaquar", category: "Bath", image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=2674&auto=format&fit=crop" },
    { name: "Orient Electric Aeroquiet", price: "₹ 5,100", brand: "Orient", category: "Fans", image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=2574&auto=format&fit=crop" },
    { name: "Kajaria Eternity 800x1600", price: "₹ 110 / sqft", brand: "Kajaria", category: "Tiles", image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2670&auto=format&fit=crop" },
    { name: "Legrand Mylinc Switches", price: "₹ 180 / piece", brand: "Legrand", category: "Electrical", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2670&auto=format&fit=crop" },
    { name: "Asian Paints Royale Luxury", price: "₹ 5,800 / 20L", brand: "Asian Paints", category: "Paint", image: "https://images.unsplash.com/photo-1562259929-b7e181d8d9b7?q=80&w=2670&auto=format&fit=crop" },
    { name: "Century Ply Club Prime", price: "₹ 120 / sqft", brand: "Century", category: "Wood", image: "https://images.unsplash.com/photo-1530663778534-11119b9bc887?q=80&w=2670&auto=format&fit=crop" }
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar */}
          <div className="w-full lg:w-1/4 shrink-0">
            <div className="sticky top-32">
              <div className="flex items-center gap-2 font-bold text-lg mb-6 border-b border-gray-200 pb-4">
                <Filter size={20} /> Filters
              </div>
              
              <div className="space-y-8">
                {/* Categories */}
                <div>
                  <h4 className="font-semibold mb-4 text-gray-900">Categories</h4>
                  <ul className="space-y-3">
                    {['All', 'Bath', 'Fans', 'Tiles', 'Electrical', 'Paint', 'Wood'].map((cat) => (
                      <li key={cat}>
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <input 
                            type="radio" 
                            name="category" 
                            checked={activeCategory === cat}
                            onChange={() => setActiveCategory(cat)}
                            className="w-4 h-4 accent-black" 
                          />
                          <span className={`${activeCategory === cat ? 'font-semibold text-black' : 'text-gray-600'} group-hover:text-black transition-colors`}>{cat}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price Range */}
                <div>
                  <h4 className="font-semibold mb-4 text-gray-900">Price Range</h4>
                  <input type="range" className="w-full accent-black mb-2" />
                  <div className="flex justify-between text-xs text-gray-500 font-medium">
                    <span>₹ 100</span>
                    <span>₹ 1,00,000+</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <button className="w-full py-3 bg-gray-100 hover:bg-gray-200 font-semibold text-sm rounded-xl transition-colors">
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid Area */}
          <div className="w-full lg:w-3/4">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">All Materials <span className="text-gray-400 font-normal text-lg">({products.length})</span></h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search materials..." 
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-full outline-none focus:border-black transition-colors text-sm w-64"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, idx) => (
                <div key={idx} className="group relative border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all bg-white">
                  <div className="aspect-[4/3] overflow-hidden bg-gray-50 relative">
                    <div 
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                      style={{ backgroundImage: `url(${product.image})` }}
                    />
                  </div>
                  
                  <div className="p-5">
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{product.brand}</div>
                    <h3 className="font-bold text-gray-900 mb-4">{product.name}</h3>
                    
                    <div className="flex items-center justify-between mt-auto">
                      <span className="font-black text-lg">{product.price}</span>
                      <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <button className="px-8 py-3 font-semibold border-2 border-black rounded-full hover:bg-black hover:text-white transition-colors">
                Load More Products
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
