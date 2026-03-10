import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';

export default function HeroMkt() {
  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center border-b border-gray-200">
      {/* Split Layout Background */}
      <div className="absolute inset-0 flex">
        <div className="w-full md:w-1/2 bg-[#f8f6f0] z-10"></div>
        <div 
          className="hidden md:block w-1/2 bg-cover bg-center z-0"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2670&auto=format&fit=crop")' }}
        ></div>
      </div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full flex">
        <div className="w-full md:w-1/2 md:pr-12 py-12">
          <div className="inline-flex items-center gap-2 bg-black text-white px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-6">
            <ShoppingBag size={16} /> <span>THE MARKETPLACE</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-neutral-900">
            Architect-Certified <br/>Premium Materials
          </h1>
          <p className="text-xl text-neutral-600 mb-10 leading-relaxed max-w-md">
            The exact imported and premium materials we use in our turnkey projects, now available directly to you.
          </p>
          
          <div className="flex gap-4">
            <Link 
              href="#products" 
              className="bg-black text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2"
            >
              Explore Products <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
