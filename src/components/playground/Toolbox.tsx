"use client";

import { LayoutTemplate, DoorOpen, Wind, Armchair, Bed, Bath, ChefHat, Grid3x3 } from 'lucide-react';

export default function Toolbox() {
  const tools = [
    { id: 'wall', name: 'Draw Wall', icon: <LayoutTemplate size={20} /> },
    { id: 'door', name: 'Add Door', icon: <DoorOpen size={20} /> },
    { id: 'window', name: 'Add Window', icon: <Wind size={20} /> },
  ];

  const furniture = [
    { id: 'sofa', name: 'Sofa', icon: <Armchair size={20} /> },
    { id: 'bed', name: 'Bed', icon: <Bed size={20} /> },
    { id: 'kitchen', name: 'Kitchen Slab', icon: <ChefHat size={20} /> },
    { id: 'bath', name: 'Bathroom fixtures', icon: <Bath size={20} /> },
    { id: 'stairs', name: 'Staircase', icon: <Grid3x3 size={20} /> },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 shrink-0 flex flex-col h-full overflow-y-auto hide-scrollbar">
      <div className="p-4 border-b border-gray-100">
        <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-4">Structural</h3>
        <div className="grid grid-cols-2 gap-2">
          {tools.map(tool => (
            <button key={tool.id} className="flex flex-col items-center justify-center p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-colors gap-2 cursor-grab active:cursor-grabbing text-gray-700">
              {tool.icon}
              <span className="text-xs font-medium text-center">{tool.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-b border-gray-100">
        <h3 className="font-bold text-sm text-gray-400 uppercase tracking-wider mb-4">Components</h3>
        <div className="grid grid-cols-2 gap-2">
          {furniture.map(item => (
            <button key={item.id} className="flex flex-col items-center justify-center p-3 bg-gray-50 border border-gray-200 rounded-xl hover:bg-gray-100 hover:border-gray-300 transition-colors gap-2 cursor-grab active:cursor-grabbing text-gray-700">
              {item.icon}
              <span className="text-xs font-medium text-center">{item.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div className="p-4 mt-auto">
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl text-yellow-800 text-sm">
          <strong>Tip:</strong> Drag components onto the grid canvas to place them.
        </div>
      </div>
    </div>
  );
}
