import Link from 'next/link';
import { ArrowRight, Grid3X3, MousePointer2, Layers, Lightbulb } from 'lucide-react';

const features = [
  { icon: <MousePointer2 size={16} />, label: "Drag & drop floor elements" },
  { icon: <Grid3X3 size={16} />, label: "Grid-based precision layout" },
  { icon: <Layers size={16} />, label: "Multi-floor design (G + 1, 2, 3)" },
  { icon: <Lightbulb size={16} />, label: "AI-powered design suggestions" },
];

export default function PlaygroundPreview() {
  return (
    <section className="py-24 bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div>
            <span className="text-yellow-500 font-semibold tracking-wider text-sm uppercase block mb-4">
              Design Playground
            </span>
            <h2 className="text-4xl md:text-5xl font-light tracking-tight mb-6">
              Design Your Own Floor Plan
            </h2>
            <p className="text-neutral-400 text-xl font-light leading-relaxed mb-10">
              Drag, drop, and visualize your home layout before construction begins. Experiment freely — no architect required.
            </p>

            <ul className="space-y-4 mb-10">
              {features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-neutral-300 text-sm">
                  <span className="text-yellow-500">{f.icon}</span>
                  {f.label}
                </li>
              ))}
            </ul>

            <Link
              href="/playground"
              className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full text-sm font-semibold tracking-wide hover:bg-neutral-100 transition-all group"
            >
              Open Design Playground
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right — Canvas Mockup */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-2xl">
              {/* Toolbar */}
              <div className="h-12 bg-neutral-800 border-b border-neutral-700 flex items-center gap-3 px-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-neutral-600" />
                  <div className="w-3 h-3 rounded-full bg-neutral-600" />
                  <div className="w-3 h-3 rounded-full bg-neutral-600" />
                </div>
                <span className="text-neutral-400 text-xs ml-2 font-mono">Design Playground — Ground Floor</span>
              </div>

              {/* Canvas area */}
              <div className="relative h-72 bg-neutral-950 overflow-hidden">
                {/* Grid pattern */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, #404040 1px, transparent 1px),
                      linear-gradient(to bottom, #404040 1px, transparent 1px)
                    `,
                    backgroundSize: '32px 32px',
                  }}
                />

                {/* Simulated room blocks */}
                <div className="absolute top-8 left-8 w-36 h-24 bg-neutral-800 border border-neutral-600 rounded flex items-center justify-center">
                  <span className="text-neutral-400 text-xs font-medium">Living Room</span>
                </div>
                <div className="absolute top-8 left-48 w-28 h-20 bg-neutral-800 border border-neutral-600 rounded flex items-center justify-center">
                  <span className="text-neutral-400 text-xs font-medium">Master BR</span>
                </div>
                <div className="absolute top-36 left-8 w-24 h-20 bg-neutral-800 border border-neutral-600 rounded flex items-center justify-center">
                  <span className="text-neutral-400 text-xs font-medium">Kitchen</span>
                </div>
                <div className="absolute top-36 left-36 w-20 h-16 bg-neutral-800 border border-neutral-600 rounded flex items-center justify-center">
                  <span className="text-neutral-400 text-xs font-medium">Bath</span>
                </div>
                <div className="absolute top-8 right-8 w-24 h-16 bg-yellow-500/10 border border-yellow-500/40 rounded flex items-center justify-center">
                  <span className="text-yellow-400 text-xs font-medium">Bedroom 2</span>
                </div>

                {/* Cursor indicator */}
                <div className="absolute bottom-6 right-6">
                  <div className="flex items-center gap-2 bg-yellow-500 text-black text-xs font-bold px-3 py-1.5 rounded-full">
                    <MousePointer2 size={12} />
                    Drop element here
                  </div>
                </div>
              </div>

              {/* Bottom bar */}
              <div className="h-10 bg-neutral-800 border-t border-neutral-700 flex items-center gap-4 px-4">
                <span className="text-neutral-500 text-xs font-mono">1,200 sqft</span>
                <span className="text-neutral-600 text-xs">|</span>
                <span className="text-neutral-500 text-xs font-mono">3 BHK</span>
                <span className="text-neutral-600 text-xs">|</span>
                <span className="text-yellow-500 text-xs font-mono">✓ AI suggestions active</span>
              </div>
            </div>

            {/* Floating suggestion card */}
            <div className="absolute -bottom-4 -right-4 bg-white text-black rounded-xl p-4 shadow-xl max-w-[180px] border border-gray-100">
              <div className="flex items-start gap-2">
                <Lightbulb size={14} className="text-yellow-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-bold mb-0.5">AI Suggestion</div>
                  <div className="text-xs text-gray-500">Bedroom size looks small. Recommend 120 sqft min.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
