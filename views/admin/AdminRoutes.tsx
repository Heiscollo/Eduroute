import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { useData } from '../../context/DataContext';
import { MapPin, Clock, ArrowRight } from 'lucide-react';

export const AdminRoutes: React.FC = () => {
  const { routes } = useData();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Route Planning</h1>
           <p className="text-slate-500">View and optimize bus routes.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {routes.map(route => (
            <Card key={route.id} className="border-slate-200">
                <CardContent className="p-0">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-900">{route.name}</h3>
                        <p className="text-sm text-slate-500">{route.stops.length} Stops • 45 mins est.</p>
                    </div>
                    <div className="p-6">
                        <div className="relative border-l-2 border-slate-200 ml-3 space-y-8">
                            {route.stops.map((stop, idx) => (
                                <div key={stop.id} className="relative pl-8">
                                    <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-white bg-yellow-500 shadow-sm z-10"></div>
                                    <div className="flex justify-between items-start group">
                                        <div>
                                            <h4 className="font-semibold text-slate-900 group-hover:text-yellow-600 transition-colors">{stop.name}</h4>
                                            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                                                <MapPin size={10} /> {stop.lat}, {stop.lng}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1 text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded">
                                            <Clock size={12} /> {stop.time}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
};
