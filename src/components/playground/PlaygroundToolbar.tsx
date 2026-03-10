"use client";

import { Save, Undo, Redo, Layers, Download } from 'lucide-react';

export default function PlaygroundToolbar() {
  return (
    <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <span className="font-bold text-lg tracking-tight">Design Playground</span>
        <div className="h-4 w-px bg-gray-300"></div>
        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
          <Layers size={16} /> Ground Floor
        </div>
      </div>

      <div className="flex items-center gap-2 text-gray-600">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Undo"><Undo size={18} /></button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Redo"><Redo size={18} /></button>
        <div className="h-4 w-px bg-gray-300 mx-2"></div>
        <button className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-colors text-sm font-semibold">
          <Save size={16} /> Save Project
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg transition-colors text-sm font-bold ml-2 hover:bg-neutral-800 shadow-sm">
          <Download size={16} /> Generate 3D Model
        </button>
      </div>
    </div>
  );
}
