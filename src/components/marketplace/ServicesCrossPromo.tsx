import Link from 'next/link';
import { HardHat, ArrowRight } from 'lucide-react';

export default function ServicesCrossPromo() {
  return (
    <section className="py-24 bg-neutral-900 border-t border-black">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-8 mx-auto">
          <HardHat size={16} /> TURNKEY CONSTRUCTION
        </div>
        
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-white max-w-4xl mx-auto">
          Planning a new home project?
        </h2>
        
        <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Don't just buy the materials. Let our expert architects and structural engineers build your dream home from the ground up.
        </p>
        
        <Link 
          href="/services" 
          className="inline-flex items-center justify-center gap-2 bg-yellow-500 text-black px-10 py-5 rounded-full font-black text-lg hover:bg-yellow-400 transition-transform hover:scale-105 shadow-[0_0_40px_rgba(234,179,8,0.3)]"
        >
          Explore Construction Services <ArrowRight size={22} />
        </Link>
      </div>
    </section>
  );
}
