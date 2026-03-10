"use client";

import { Lightbulb, Info, AlertTriangle } from 'lucide-react';

export default function SmartSuggestions() {
  const suggestions = [
    { type: 'info', title: 'Bedroom Added', message: 'Recommended standard master bedroom size: 10x12 ft for optimal space usage.', icon: <Info size={16} /> },
    { type: 'tip', title: 'Ventilation Check', message: 'You have drawn a Kitchen. Add a ventilation window facing East or North.', icon: <Lightbulb size={16} className="text-yellow-600" /> },
    { type: 'warning', title: 'Staircase Placement', message: 'Minimum staircase width should be 3.5 ft to comply with safety codes.', icon: <AlertTriangle size={16} className="text-red-500" /> }
  ];

  return (
    <div className="w-80 bg-white border-l border-gray-200 shrink-0 flex flex-col h-full overflow-y-auto">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
        </span>
        <h2 className="font-bold text-gray-900">Smart AI Assistant</h2>
      </div>

      <div className="p-4 space-y-4">
        {suggestions.map((sug, i) => (
          <div key={i} className={`p-4 rounded-xl border ${
            sug.type === 'tip' ? 'bg-yellow-50 border-yellow-200 text-yellow-900' : 
            sug.type === 'warning' ? 'bg-red-50 border-red-200 text-red-900' : 
            'bg-blue-50 border-blue-200 text-blue-900'
          }`}>
            <h4 className="font-bold text-sm mb-1 flex items-center gap-2">
              {sug.icon} {sug.title}
            </h4>
            <p className="text-xs opacity-90 leading-relaxed">{sug.message}</p>
          </div>
        ))}
        
        <div className="p-4 border-2 border-dashed border-gray-200 rounded-xl text-center mt-8">
          <p className="text-sm text-gray-400 font-medium">Draw more rooms on the canvas to get architectural suggestions.</p>
        </div>
      </div>
    </div>
  );
}
