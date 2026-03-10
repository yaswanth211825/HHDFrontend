"use client";

import { motion } from 'framer-motion';

export default function TrustIndicators() {
  const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "25+", label: "Years Experience" },
    { value: "12", label: "Cities Served" },
    { value: "200+", label: "Architects & Engineers" }
  ];

  return (
    <section className="bg-white text-black py-24 relative overflow-hidden">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] z-0"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:divide-x divide-gray-100">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center p-4"
            >
              <div className="text-4xl md:text-6xl font-black text-black mb-2 tracking-tighter">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-gray-500 font-medium uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 max-w-3xl mx-auto text-center bg-black text-white p-12 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600"></div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Start Your Home Project Today</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">Join hundreds of NRIs and locals who have trusted Happy Home Developers with their dream projects.</p>
          <a href="/services#start" className="inline-block bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-transform hover:scale-105 shadow-xl">
            Start Project
          </a>
        </div>
      </div>
    </section>
  );
}
