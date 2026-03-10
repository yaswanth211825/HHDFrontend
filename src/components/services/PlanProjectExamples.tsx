"use client";

import { useState } from 'react';
import { MapPin, Maximize, Layers } from 'lucide-react';

type PlanKey = 'basic' | 'premium';

const projectData: Record<PlanKey, { title: string; plotSize: string; floors: string; location: string; image: string }[]> = {
  basic: [
    {
      title: "Serene 3BHK, Miyapur",
      plotSize: "30×40 ft",
      floors: "G + 1",
      location: "Hyderabad",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Family Home, LB Nagar",
      plotSize: "40×50 ft",
      floors: "G + 2",
      location: "Hyderabad",
      image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1200&auto=format&fit=crop",
    },
  ],
  premium: [
    {
      title: "Luxury Villa, Jubilee Hills",
      plotSize: "50×60 ft",
      floors: "G + 2",
      location: "Hyderabad",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Modern Courtyard Home, Kokapet",
      plotSize: "40×60 ft",
      floors: "G + 3",
      location: "Hyderabad",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
    },
  ],
};

export default function PlanProjectExamples() {
  const [activePlan, setActivePlan] = useState<PlanKey>('basic');

  return (
    <section id="examples" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="text-yellow-500 font-semibold tracking-wider text-sm uppercase block mb-4">
            Built Projects
          </span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight">
              Homes Built on Each Plan
            </h2>
            {/* Plan Tabs */}
            <div className="flex items-center border border-neutral-700 rounded-full p-1 w-fit">
              {(['basic', 'premium'] as PlanKey[]).map((plan) => (
                <button
                  key={plan}
                  onClick={() => setActivePlan(plan)}
                  className={`px-6 py-2 rounded-full text-sm font-semibold tracking-wide transition-all ${
                    activePlan === plan
                      ? 'bg-white text-black'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {plan === 'basic' ? 'Basic Projects' : 'Premium Projects'}
                </button>
              ))}
            </div>
          </div>
          <p className="text-neutral-400 mt-4 max-w-xl text-lg font-light">
            Real homes we have built. Every project delivered on time, within budget.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectData[activePlan].map((project, i) => (
            <div
              key={i}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] border border-neutral-800 hover:border-neutral-600 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Plan tag */}
              <div className="absolute top-5 left-5">
                <span className={`text-xs font-bold px-3 py-1.5 rounded-full tracking-wider uppercase ${
                  activePlan === 'basic'
                    ? 'bg-white/20 text-white backdrop-blur-sm border border-white/20'
                    : 'bg-yellow-500 text-black'
                }`}>
                  {activePlan === 'basic' ? 'Basic Plan' : 'Premium Plan'}
                </span>
              </div>

              {/* Project info */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-yellow-400 transition-colors">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-3">
                  <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/10">
                    <Maximize size={11} /> {project.plotSize}
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/10">
                    <Layers size={11} /> {project.floors}
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/10">
                    <MapPin size={11} /> {project.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#projects"
            className="text-sm font-semibold text-neutral-400 hover:text-white transition-colors underline underline-offset-4"
          >
            View all completed projects ↓
          </a>
        </div>
      </div>
    </section>
  );
}
