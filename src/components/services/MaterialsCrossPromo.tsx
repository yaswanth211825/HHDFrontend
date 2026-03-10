import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function MaterialsCrossPromo() {
  const materials = [
    { name: "Premium Tiles", image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=2670&auto=format&fit=crop" },
    { name: "Lighting & Electricals", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=2670&auto=format&fit=crop" },
    { name: "Sanitaryware", image: "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=2674&auto=format&fit=crop" },
    { name: "Imported Furniture", image: "https://images.unsplash.com/photo-1540574163026-643ea20d25b5?q=80&w=2670&auto=format&fit=crop" },
  ];

  return (
    <section className="py-24 bg-white text-black border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8 bg-black text-white p-10 md:p-16 rounded-3xl shadow-xl relative overflow-hidden">
          {/* Background Accents */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-yellow-500/10 blur-[100px] rounded-full pointer-events-none"></div>
          
          <div className="relative z-10 md:w-1/2">
            <div className="flex items-center gap-2 text-yellow-500 font-bold tracking-wider text-sm uppercase mb-4">
              <ShieldCheck size={18} /> Architect Certified Materials
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Want to source your own materials?</h2>
            <p className="text-gray-300 text-lg mb-8 max-w-lg">
              Even if you aren't building with us, you can purchase the exact same premium, architect-certified materials we use in our luxury projects through our Materials Marketplace.
            </p>
            <Link 
              href="/marketplace" 
              className="inline-flex items-center justify-center gap-2 bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-colors shadow-lg"
            >
              Explore Materials Marketplace <ArrowRight size={20} />
            </Link>
          </div>

          <div className="relative z-10 md:w-1/2 grid grid-cols-2 gap-4">
            {materials.map((mat, idx) => (
              <div key={idx} className="relative h-32 md:h-40 rounded-2xl overflow-hidden group border border-white/10">
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                  style={{ backgroundImage: `url(${mat.image})` }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute bottom-3 left-3 right-3 text-white font-semibold text-sm drop-shadow-md">
                  {mat.name}
                </div>
              </div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
