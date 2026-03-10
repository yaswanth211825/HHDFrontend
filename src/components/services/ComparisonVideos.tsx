"use client";

import { Play, Check } from 'lucide-react';

const videos = [
  {
    plan: "Basic Plan",
    title: "Basic Plan House Tour",
    thumbnail: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "ISI-grade steel & cement throughout",
      "Aluminium windows with MS grills",
      "Tractor Emulsion interior paint",
      "Anti-skid tiled parking & balcony",
    ],
  },
  {
    plan: "Premium Plan",
    title: "Premium Plan House Tour",
    thumbnail: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop",
    highlights: [
      "Teak wood doors & uPVC windows",
      "Marble flooring up to ₹140/sqft",
      "Jaquar bathroom fittings",
      "Apcolite Premium interior paint",
    ],
  },
];

export default function ComparisonVideos() {
  return (
    <section id="videos" className="py-24 bg-white text-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <span className="text-yellow-600 font-semibold tracking-wider text-sm uppercase block mb-4">
            See the Difference
          </span>
          <h2 className="text-4xl md:text-5xl font-light tracking-tight text-black mb-4">
            Plan House Tours
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Watch real homes we've built under each plan. See the quality difference before you decide.
          </p>
        </div>

        {/* Videos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videos.map((video, i) => (
            <div key={i} className="flex flex-col gap-6">
              {/* Video Thumbnail */}
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden group cursor-pointer border border-gray-100 hover:border-gray-200 transition-colors">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${video.thumbnail})` }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors duration-300" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                    <Play className="text-white ml-1" fill="white" size={28} />
                  </div>
                </div>

                {/* Plan label */}
                <div className="absolute bottom-4 left-4">
                  <span className={`text-xs font-bold px-4 py-2 rounded-full backdrop-blur-sm tracking-wide ${
                    i === 0
                      ? 'bg-white/20 text-white border border-white/20'
                      : 'bg-yellow-500 text-black'
                  }`}>
                    {video.plan}
                  </span>
                </div>
              </div>

              {/* Video title */}
              <h3 className="text-xl font-semibold text-black">{video.title}</h3>

              {/* Highlights */}
              <ul className="space-y-3">
                {video.highlights.map((highlight, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm text-gray-600">
                    <Check size={14} className="text-black mt-0.5 shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#start"
                className={`mt-2 flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all ${
                  i === 0
                    ? 'bg-black text-white hover:bg-neutral-800'
                    : 'bg-yellow-500 text-black hover:bg-yellow-400'
                }`}
              >
                Start with {video.plan}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
