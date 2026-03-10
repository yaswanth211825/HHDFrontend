"use client";

import { useState } from 'react';

type PlanKey = 'basic' | 'premium';

const materialData: Record<PlanKey, { label: string; spec: string; image: string }[]> = {
  basic: [
    {
      label: "Doors",
      spec: "Flush door with veneer & salwood frame — up to ₹20,000",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Flooring",
      spec: "Tiles / Granite — up to ₹50/sqft",
      image: "https://images.unsplash.com/photo-1604709177225-055f99402ea3?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Kitchen Cabinets",
      spec: "Standard modular — ISI marked fittings",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Wall Finishes",
      spec: "Tractor Emulsion interior paint",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Windows",
      spec: "Aluminium windows — ₹400/sqft — Jindal Profiles",
      image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Bathroom Fittings",
      spec: "Hindware — up to ₹30,000 per 1000 sqft",
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Electrical Fittings",
      spec: "Legrand Allzy / GM switches & sockets",
      image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Paint",
      spec: "Ace Exterior Emulsion / Tractor Emulsion interior",
      image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?q=80&w=800&auto=format&fit=crop",
    },
  ],
  premium: [
    {
      label: "Doors",
      spec: "Teak door & frame — up to ₹40,000",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Flooring",
      spec: "Tiles / Granite / Marble — up to ₹140/sqft",
      image: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Kitchen Cabinets",
      spec: "Premium modular — Carysil / Futura sink",
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Wall Finishes",
      spec: "Apcolite Premium Emulsion / texture finish",
      image: "https://images.unsplash.com/photo-1615529162924-f8605388461d?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Windows",
      spec: "uPVC windows — ₹750/sqft — NCL Veka",
      image: "https://images.unsplash.com/photo-1534237710431-e2fc698436d0?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Bathroom Fittings",
      spec: "Jaquar — up to ₹70,000 per 1000 sqft",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Electrical Fittings",
      spec: "Legrand Mylinc / Havells Coral switches",
      image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800&auto=format&fit=crop",
    },
    {
      label: "Paint",
      spec: "Apex Emulsion exterior / Apcolite interior",
      image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?q=80&w=800&auto=format&fit=crop",
    },
  ],
};

export default function MaterialsGallery() {
  const [activePlan, setActivePlan] = useState<PlanKey>('basic');

  return (
    <section id="materials" className="py-24 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase block mb-4">
            Materials Used
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-black">
              What Goes Into Your Home
            </h2>
            {/* Plan Tabs */}
            <div className="flex items-center border border-gray-200 rounded-full p-1 w-fit">
              {(['basic', 'premium'] as PlanKey[]).map((plan) => (
                <button
                  key={plan}
                  onClick={() => setActivePlan(plan)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold tracking-wide transition-all ${
                    activePlan === plan
                      ? 'bg-black text-white'
                      : 'text-gray-500 hover:text-black'
                  }`}
                >
                  {plan === 'basic' ? 'Basic Plan' : 'Premium Plan'}
                </button>
              ))}
            </div>
          </div>
          <p className="text-gray-500 mt-4 max-w-xl">
            Every material is sourced from verified suppliers. Upgrade your plan to access premium finishes.
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {materialData[activePlan].map((item, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden aspect-square border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${item.image})` }}
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-white font-semibold text-sm mb-1">{item.label}</div>
                <div className="text-gray-300 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.spec}
                </div>
              </div>

              {/* Plan badge */}
              <div className="absolute top-3 right-3">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  activePlan === 'basic'
                    ? 'bg-white/20 text-white backdrop-blur-sm'
                    : 'bg-yellow-500/90 text-black'
                }`}>
                  {activePlan === 'basic' ? 'Basic' : 'Premium'}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#comparison"
            className="text-sm font-semibold text-gray-600 hover:text-black transition-colors underline underline-offset-4"
          >
            See full material specifications in the comparison table ↓
          </a>
        </div>
      </div>
    </section>
  );
}
