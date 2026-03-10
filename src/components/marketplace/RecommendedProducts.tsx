"use client";

import { Star, ShoppingCart } from 'lucide-react';

export default function RecommendedProducts() {
  const products = [
    {
      id: 1,
      name: "Kohler Sensate Smart Faucet",
      price: "₹ 45,000",
      spec: "Touchless, AC Powered",
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2674&auto=format&fit=crop"
    },
    {
      id: 2,
      name: "Italian Statuario Marble",
      price: "₹ 1,500 / sqft",
      spec: "18mm Premium Quality",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2670&auto=format&fit=crop"
    },
    {
      id: 3,
      name: "Hafele Digital Lock",
      price: "₹ 28,000",
      spec: "Biometric & RFID",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=2670&auto=format&fit=crop"
    },
    {
      id: 4,
      name: "Philips Hue Aurelle",
      price: "₹ 12,500",
      spec: "Smart Ceiling Panel",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2670&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-yellow-600 font-bold tracking-wider text-sm uppercase mb-3">
              <Star size={18} fill="currentColor" /> Architect Pick
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900">Recommended by Architects</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-xl transition-all">
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500 MixBlendMultiply"
                  style={{ backgroundImage: `url(${product.image})` }}
                />
                
                {/* Badge */}
                <div className="absolute top-4 left-4 bg-black text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  Top Rated
                </div>
              </div>

              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 leading-tight">{product.name}</h3>
                </div>
                
                <p className="text-sm text-gray-500 mb-4">{product.spec}</p>
                
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xl font-black text-black">{product.price}</span>
                  <div className="flex items-center gap-1 text-xs font-bold text-gray-700 bg-gray-100 px-2 py-1 rounded-md">
                    <Star size={12} fill="currentColor" className="text-yellow-500" /> {product.rating}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 bg-gray-100 text-black font-semibold py-2.5 rounded-xl hover:bg-gray-200 transition-colors text-sm">
                    Details
                  </button>
                  <button className="flex items-center justify-center w-12 bg-black text-white rounded-xl hover:bg-neutral-800 transition-colors shadow-md active:scale-95">
                    <ShoppingCart size={18} />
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
