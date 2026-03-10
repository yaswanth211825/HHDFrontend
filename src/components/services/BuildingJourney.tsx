"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Map, PenTool, ClipboardCheck, HardHat, PaintBucket, Key } from 'lucide-react';

export default function BuildingJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const phases = [
    {
      id: "01",
      title: "Land Acquisition",
      desc: "Site assessment, legal verification, and soil testing.",
      icon: <Map className="text-neutral-500 group-hover:text-white transition-colors" size={32} />
    },
    {
      id: "02",
      title: "Planning",
      desc: "Architectural planning, permits, and government approvals.",
      icon: <ClipboardCheck className="text-neutral-500 group-hover:text-white transition-colors" size={32} />
    },
    {
      id: "03",
      title: "Design",
      desc: "3D floor plans, elevations, and structural drawings.",
      icon: <PenTool className="text-neutral-500 group-hover:text-white transition-colors" size={32} />
    },
    {
      id: "04",
      title: "Construction",
      desc: "RCC framework, brickwork, and structural integrity.",
      icon: <HardHat className="text-neutral-500 group-hover:text-white transition-colors" size={32} />
    },
    {
      id: "05",
      title: "Interiors",
      desc: "Woodwork, flooring, kitchen, and finishing touches.",
      icon: <PaintBucket className="text-neutral-500 group-hover:text-white transition-colors" size={32} />
    },
    {
      id: "06",
      title: "Final Delivery",
      desc: "Quality inspection, handover, and after-sales support.",
      icon: <Key className="text-neutral-500 group-hover:text-white transition-colors" size={32} />
    }
  ];

  return (
    <section ref={containerRef} id="journey" className="py-32 bg-[#050505] text-white overflow-hidden relative border-t border-neutral-900">
      
      {/* Background Graphic */}
      <motion.div 
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, 300]), opacity: 0.05 }}
        className="absolute inset-0 pointer-events-none flex items-center justify-center font-black text-[20vw] tracking-tighter text-white select-none"
      >
        JOURNEY
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-24 md:w-2/3">
          <span className="text-neutral-500 font-medium tracking-[0.2em] text-xs uppercase mb-4 block">The Process</span>
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter mb-8 text-neutral-200">
            Where Are You in Your Home-Building Journey?
          </h2>
          <p className="text-neutral-400 text-xl font-light leading-relaxed max-w-xl tracking-wide">
            From finding land to getting the keys — we manage all 6 stages of home construction so you can focus on what matters.
          </p>
        </div>

        <div className="space-y-4">
          {phases.map((phase) => (
            <div 
              key={phase.id}
              className="group border-b border-neutral-800 py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-neutral-900/50 transition-colors px-4 -mx-4 rounded-xl cursor-pointer"
            >
              <div className="flex items-center gap-8 md:gap-16">
                <span className="text-2xl md:text-3xl font-light text-neutral-600 w-16 group-hover:text-white transition-colors tracking-widest">
                  {phase.id}.
                </span>
                <div>
                  <h3 className="text-3xl md:text-5xl font-light tracking-tight text-neutral-300 group-hover:text-white transition-colors mb-2">
                    {phase.title}
                  </h3>
                  <p className="text-neutral-500 text-lg font-light tracking-wide group-hover:text-neutral-400 transition-colors">
                    {phase.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 ml-24 md:ml-0">
                {phase.icon}
                <a href="#start" className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity border border-neutral-700 hover:border-white px-6 py-3 rounded-full text-sm font-medium tracking-widest uppercase">
                  Request Service
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
