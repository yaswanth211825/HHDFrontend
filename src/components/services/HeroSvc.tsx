import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function HeroSvc() {
  return (
    <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center">
      {/* Background Image / Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541888086225-f674bd2584ee?q=80&w=2600&auto=format&fit=crop")' }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20 z-10"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
          End-to-End Home Construction
        </h1>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          From land acquisition to final delivery. Transparent pricing, strict timelines, and premium quality construction for your dream home.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="#start" 
            className="bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors"
          >
            Start Your Project
          </Link>
          <Link 
            href="#floor-plans" 
            className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
          >
            Explore Floor Plans <ChevronRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
