import React, { useEffect, useState } from 'react';
import { Bus as BusIcon, MapPin } from 'lucide-react';
import { BusRoute } from '../types';

// This simulates a map without needing a heavy library like Leaflet/Google Maps for the demo
// It draws an SVG path and animates a bus along it.

interface MapVisualizerProps {
  route?: BusRoute | null;
  busProgress?: number; // 0 to 100 representing percentage along route
  className?: string;
  isLive?: boolean;
}

export const MapVisualizer: React.FC<MapVisualizerProps> = ({ route, busProgress = 0, className = '', isLive = false }) => {
  const [internalProgress, setInternalProgress] = useState(busProgress);

  useEffect(() => {
    if (!isLive) return;
    
    // Simulate movement if live
    const interval = setInterval(() => {
      setInternalProgress(prev => {
        const next = prev + 0.5;
        return next > 100 ? 0 : next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isLive]);

  // SVG Coordinates for a mock route path
  const points = "10,90 30,80 50,80 60,50 80,40 90,10";
  
  // Calculate approximate position based on progress (Linear interpolation between stops is complex in pure SVG without a library, 
  // so we will translate the percentage to a simple X/Y on the viewBox for demo purposes)
  
  // Simple bezier path for visual
  const pathData = "M10,90 Q30,90 40,70 T60,50 T90,10";

  return (
    <div className={`relative bg-slate-100 rounded-xl overflow-hidden border border-slate-200 ${className}`}>
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-10" 
           style={{ backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-md shadow-sm text-xs font-semibold text-slate-600 border border-slate-200 z-10">
        Live Tracking
      </div>
      
      <svg className="w-full h-full p-8" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Streets */}
        <path d={pathData} fill="none" stroke="#cbd5e1" strokeWidth="6" strokeLinecap="round" />
        <path d={pathData} fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        
        {/* Stops */}
        {route?.stops.map((stop, i) => {
             // Mock positions along the path for demo visualization
             // Real implementation would project Lat/Lng to SVG coord
             const x = 10 + (i * 30);
             const y = 90 - (i * 30);
             return (
               <g key={stop.id}>
                 <circle cx={x} cy={y} r="3" fill="#3b82f6" stroke="white" strokeWidth="1" />
                 <text x={x + 4} y={y} fontSize="3" fill="#475569" fontWeight="bold">{stop.name.split(' ')[0]}</text>
               </g>
             )
        })}

        {/* The Bus - We use a motion simulation logic for position */}
        {/* For this simplified demo, we just interpolate X/Y crudely based on progress */}
        <foreignObject x={10 + (internalProgress * 0.8)} y={90 - (internalProgress * 0.8)} width="8" height="8" className="overflow-visible">
            <div className="relative -translate-x-1/2 -translate-y-1/2">
                <div className="bg-yellow-400 p-1.5 rounded-full border-2 border-white shadow-lg relative z-20">
                    <BusIcon size={12} className="text-yellow-900" />
                </div>
                {/* Ping animation */}
                <div className="absolute inset-0 rounded-full bg-yellow-400 animate-ping opacity-75 z-10"></div>
            </div>
        </foreignObject>
      </svg>
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex gap-4">
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-2 py-1 rounded shadow-sm text-xs">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span>Stop</span>
        </div>
        <div className="flex items-center gap-2 bg-white/80 backdrop-blur px-2 py-1 rounded shadow-sm text-xs">
          <div className="w-2 h-2 rounded-full bg-yellow-400 border border-yellow-600"></div>
          <span>Bus</span>
        </div>
      </div>
    </div>
  );
};
