"use client";

import { Star, ShieldCheck, Ruler, ArrowRight, Wrench } from 'lucide-react';

export default function ProductDetail() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Image Gallery */}
          <div className="w-full lg:w-1/2">
            <div className="bg-gray-50 rounded-3xl overflow-hidden aspect-square relative mb-6 border border-gray-100">
              <div 
                className="absolute inset-0 bg-cover bg-center MixBlendMultiply"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2674&auto=format&fit=crop")' }}
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map((i) => (
                <div key={i} className={`aspect-square rounded-2xl overflow-hidden border-2 cursor-pointer ${i === 1 ? 'border-black' : 'border-transparent hover:border-gray-200'}`}>
                  <div 
                    className="w-full h-full bg-cover bg-center bg-gray-50"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2674&auto=format&fit=crop")' }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            
            <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-6 w-max border border-yellow-200">
              <ShieldCheck size={16} /> ARCHITECT RECOMMENDED
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-black">
              Kohler Sensate Smart Faucet
            </h1>
            
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center gap-1 text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                <Star size={14} fill="currentColor" className="text-yellow-500" /> 5.0 Rating
              </div>
              <span className="text-gray-400 text-sm underline cursor-pointer">Read 124 Reviews</span>
            </div>

            <div className="text-4xl font-black mb-10 text-black">
              ₹ 45,000
            </div>

            <p className="text-gray-600 text-lg mb-10 leading-relaxed border-b border-gray-200 pb-10">
              The Sensate touchless faucet frees your hands so you can speed through cooking and cleanup tasks while enjoying a cleaner, more hygienic kitchen environment.
            </p>

            {/* Spec Features */}
            <div className="grid grid-cols-2 gap-6 mb-12">
              <div className="flex gap-4 items-start">
                <div className="bg-gray-100 p-3 rounded-xl text-black"><Ruler size={20}/></div>
                <div>
                  <h4 className="font-bold text-sm">Dimensions</h4>
                  <p className="text-gray-500 text-sm mt-1">15.5" H x 8.4" W</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="bg-gray-100 p-3 rounded-xl text-black"><Wrench size={20}/></div>
                <div>
                  <h4 className="font-bold text-sm">Installation</h4>
                  <p className="text-gray-500 text-sm mt-1">1-hole / 3-hole mount</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <button className="flex-1 bg-black text-white px-8 py-5 rounded-full font-bold text-lg hover:bg-neutral-800 transition-colors shadow-xl shadow-black/20 flex justify-center items-center gap-2">
                Add to Cart
              </button>
              <button className="flex-1 bg-white border-2 border-black text-black px-8 py-5 rounded-full font-bold text-lg hover:bg-gray-50 transition-colors flex justify-center items-center gap-2">
                Request Installation <ArrowRight size={20}/>
              </button>
            </div>
            
            <p className="text-sm text-center text-gray-400 mt-2">Includes standard 10-year manufacturer warranty.</p>

          </div>

        </div>
      </div>
    </section>
  );
}
