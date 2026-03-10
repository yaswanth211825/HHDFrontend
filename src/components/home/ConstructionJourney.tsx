"use client";

import { motion } from 'framer-motion';
import { Map, PenTool, ClipboardCheck, HardHat, PaintBucket, Key } from 'lucide-react';
import Link from 'next/link';

export default function ConstructionJourney() {
  const steps = [
    { id: 1, name: "Land", icon: <Map size={24} />, desc: "Acquisition & Survey" },
    { id: 2, name: "Design", icon: <PenTool size={24} />, desc: "Architecture & 3D" },
    { id: 3, name: "Approvals", icon: <ClipboardCheck size={24} />, desc: "Legal & Sanctions" },
    { id: 4, name: "Construction", icon: <HardHat size={24} />, desc: "RCC & Brickwork" },
    { id: 5, name: "Interiors", icon: <PaintBucket size={24} />, desc: "Woodwork & Finishes" },
    { id: 6, name: "Handover", icon: <Key size={24} />, desc: "Keys Delivered" },
  ];

  return (
    <section className="py-24 bg-neutral-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:flex justify-between items-end">
          <div className="max-w-2xl">
            <span className="text-yellow-500 font-semibold tracking-wider text-sm uppercase mb-4 block">The Process</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Your Construction Journey</h2>
            <p className="text-gray-400 mt-4 text-lg">We handle every single step. Choose where you are in the journey to explore our specialized services.</p>
          </div>
          <Link href="/services#flow" className="hidden md:inline-flex items-center gap-2 text-white hover:text-yellow-500 transition-colors pb-2 border-b border-white hover:border-yellow-500">
            View Detailed Breakdown
          </Link>
        </div>

        <div className="relative mt-20 hidden md:block">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 z-0 rounded-full" />
          <motion.div 
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-yellow-500 to-yellow-300 -translate-y-1/2 z-0 rounded-full"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          <div className="grid grid-cols-6 gap-4 relative z-10 cursor-pointer">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id} 
                className="flex flex-col items-center group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                whileHover={{ y: -10 }}
              >
                <Link href={`/services#step-${step.id}`} className="flex flex-col items-center w-full">
                  <div className="w-16 h-16 rounded-full bg-neutral-900 border-2 border-white/20 flex items-center justify-center text-white mb-6 group-hover:border-yellow-500 group-hover:bg-yellow-500 group-hover:text-black transition-all shadow-xl">
                    {step.icon}
                  </div>
                  <h4 className="font-bold text-lg mb-1">{step.name}</h4>
                  <p className="text-xs text-gray-500 text-center max-w-[120px]">{step.desc}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden space-y-4">
          {steps.map((step) => (
            <Link key={step.id} href={`/services#step-${step.id}`} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/10 hover:border-yellow-500 transition-colors">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-yellow-500 shrink-0">
                {step.icon}
              </div>
              <div>
                <h4 className="font-bold">{step.name}</h4>
                <p className="text-sm text-gray-400">{step.desc}</p>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
