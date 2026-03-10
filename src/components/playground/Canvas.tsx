"use client";

import { Maximize2 } from 'lucide-react';

export default function Canvas() {
  return (
    <div className="flex-1 bg-gray-100 relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 z-0 opacity-20" style={{
        backgroundImage: `linear-gradient(to right, #888 1px, transparent 1px), linear-gradient(to bottom, #888 1px, transparent 1px)`,
        backgroundSize: `40px 40px`
      }}></div>
      
      {/* Sub Grid Pattern */}
      <div className="absolute inset-0 z-0 opacity-10" style={{
        backgroundImage: `linear-gradient(to right, #888 1px, transparent 1px), linear-gradient(to bottom, #888 1px, transparent 1px)`,
        backgroundSize: `10px 10px`
      }}></div>

      {/* Mock Placed Element 1 - Walls */}
      <div className="absolute top-[20%] left-[20%] w-[320px] h-[240px] border-4 border-black bg-white/50 z-10 flex items-center justify-center font-bold text-gray-400">
        10x12 Master Bedroom
      </div>

      {/* Mock Placed Element 2 - Bed */}
      <div className="absolute top-[25%] left-[22%] w-[80px] h-[100px] border-2 border-blue-500 bg-blue-100 z-20 flex items-center justify-center rounded-sm shadow-sm cursor-move">
        Bed
      </div>

      {/* Action Overlay */}
      <div className="absolute bottom-6 right-6 z-30">
        <button className="bg-white p-3 rounded-full shadow-lg border border-gray-200 text-gray-600 hover:text-black transition-colors">
          <Maximize2 size={20} />
        </button>
      </div>
    </div>
  );
}
