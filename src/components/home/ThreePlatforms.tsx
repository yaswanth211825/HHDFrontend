import Link from 'next/link';
import { Building2, ShoppingBag, PenTool } from 'lucide-react';

export default function ThreePlatforms() {
  const platforms = [
    {
      id: "services",
      title: "Services Platform",
      description: "End-to-end home building services. From land acquisition to final delivery.",
      image: "https://images.unsplash.com/photo-1541888086225-f674bd2584ee?q=80&w=2600&auto=format&fit=crop",
      icon: <Building2 className="w-8 h-8 mb-4 text-black" />,
      buttonText: "Start Project",
      href: "/services",
      color: "bg-gray-50"
    },
    {
      id: "marketplace",
      title: "Materials Marketplace",
      description: "Architect-recommended premium home materials and imports.",
      image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=2574&auto=format&fit=crop",
      icon: <ShoppingBag className="w-8 h-8 mb-4 text-black" />,
      buttonText: "Explore Materials",
      href: "/marketplace",
      color: "bg-white"
    },
    {
      id: "playground",
      title: "Design Playground",
      description: "Design your house interactively. Drag and drop to generate functional floor plans.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2662&auto=format&fit=crop",
      icon: <PenTool className="w-8 h-8 mb-4 text-black" />,
      buttonText: "Open Playground",
      href: "/playground",
      color: "bg-gray-50"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Three Wings. One Platform.</h2>
          <p className="text-gray-600 text-lg">Whether you want us to build your home, buy architect-certified materials, or sketch your own floor plans, we have the specialized tools for you.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {platforms.map((platform) => (
            <div key={platform.id} className={`group rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 ${platform.color}`}>
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
                <div 
                  className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-700 ease-out" 
                  style={{ backgroundImage: `url(${platform.image})` }}
                />
              </div>
              <div className="p-8 relative">
                <div className="absolute -top-12 right-8 bg-white p-4 rounded-2xl shadow-lg z-20 transition-transform group-hover:-translate-y-2">
                  {platform.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{platform.title}</h3>
                <p className="text-gray-600 mb-8 h-12">{platform.description}</p>
                <Link 
                  href={platform.href}
                  className="inline-flex items-center justify-center w-full py-4 rounded-xl bg-black text-white font-semibold hover:bg-neutral-800 transition-colors"
                >
                  {platform.buttonText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
