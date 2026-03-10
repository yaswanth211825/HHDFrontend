import Link from 'next/link';
import { ArrowRight, PenTool } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image / Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2675&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-2xl text-white">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 backdrop-blur-md text-sm font-semibold mb-6 tracking-wider border border-white/20">
            PREMIUM CONSTRUCTION
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
            Build Your Home in India — <span className="text-yellow-500 font-serif italic">From Anywhere</span>
          </h1>
          <p className="text-xl text-gray-200 mb-10 leading-relaxed max-w-lg">
            Experience complete transparency with end-to-end architecture, construction, and premium materials marketplace all in one platform.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/services" 
              className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2"
            >
              Start Your Project <ArrowRight size={20} />
            </Link>
            <Link 
              href="/playground" 
              className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
            >
              Design Your Floor Plan <PenTool size={20} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
