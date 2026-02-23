import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useData } from '../../context/DataContext';
import { MapVisualizer } from '../../components/MapVisualizer';
import { StudentStatus } from '../../types';
import { MapPin, Clock, Phone, Bus, User, ShieldCheck, CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const ParentOverview: React.FC = () => {
  const { user } = useAuth();
  const { students, buses, routes } = useData();

  const child = students.find(s => s.parentId === user?.id) || students[0]; 
  const bus = buses.find(b => b.id === child.busId);
  const route = routes.find(r => r.id === bus?.routeId);
  
  const isBusActive = bus?.status === 'ACTIVE';

  const getChildStatusBadge = () => {
      switch(child.status) {
          case StudentStatus.ON_BUS: 
            return <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-800 font-bold border border-green-200"><Bus size={18} /> On Board</span>;
          case StudentStatus.WAITING: 
            return <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-100 text-yellow-800 font-bold border border-yellow-200 animate-pulse"><Clock size={18} /> Waiting for Bus</span>;
          case StudentStatus.DROPPED_OFF: 
            return <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 text-slate-800 font-bold border border-slate-200"><MapPin size={18} /> Arrived Safely</span>;
          default: 
            return <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-100 text-red-800 font-bold border border-red-200">Unknown</span>;
      }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header Section */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-lg flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
         {/* Decorative BG */}
         <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full mix-blend-overlay opacity-10 filter blur-3xl -translate-y-1/2 translate-x-1/2"></div>
         
         <div className="z-10">
            <h1 className="text-3xl font-bold mb-1">Jambo, {user?.name.split(' ')[0]}! 👋</h1>
            <p className="text-slate-300">Here is the latest update for <span className="text-yellow-400 font-semibold">{child.name}</span>.</p>
         </div>
         <div className="z-10 bg-white/10 backdrop-blur-md p-1.5 rounded-full">
            {getChildStatusBadge()}
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Live Map & Status (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
            {/* Status Alert Banner (Conditional) */}
            {isBusActive && (
                <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg shadow-sm flex items-start gap-3">
                    <AlertTriangle className="text-yellow-600 shrink-0" />
                    <div>
                        <h4 className="font-bold text-yellow-800">Traffic Update: Ngong Road</h4>
                        <p className="text-sm text-yellow-700 mt-1">Moderate traffic reported near Prestige Plaza. Expect a 5-10 min delay.</p>
                    </div>
                </div>
            )}

            <Card className="border-slate-200 shadow-md overflow-hidden flex flex-col min-h-[500px]">
                <div className="bg-white border-b border-slate-100 p-4 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                        <MapPin className="text-yellow-500" /> Live Location
                    </div>
                    <div className="text-xs font-semibold bg-slate-100 text-slate-500 px-2 py-1 rounded">
                        Updated: Just now
                    </div>
                </div>
                <div className="flex-1 relative bg-slate-100">
                    <MapVisualizer route={route} busProgress={isBusActive ? 65 : 0} isLive={isBusActive} className="absolute inset-0 h-full w-full" />
                    
                    {!isBusActive && (
                        <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm z-10">
                            <div className="text-center p-8 bg-white rounded-2xl shadow-xl border border-slate-100 max-w-sm mx-4">
                                <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Bus className="h-8 w-8 text-yellow-600" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">Bus is Parked</h3>
                                <p className="text-slate-500">The morning run has not started yet. Check back later.</p>
                            </div>
                        </div>
                    )}
                </div>
            </Card>
        </div>

        {/* Right Column: Timeline & Driver (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
            
            {/* Route Timeline */}
            <Card className="border-slate-200 shadow-md">
                <CardHeader className="bg-slate-50 border-b border-slate-100">
                    <CardTitle className="text-base">Route Progress</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="p-6 relative">
                        {/* Vertical Line */}
                        <div className="absolute left-9 top-8 bottom-8 w-0.5 bg-slate-200"></div>

                        <div className="space-y-8 relative">
                            {route?.stops.map((stop, idx) => {
                                // Mock logic for visual state
                                const isPassed = idx === 0; // First stop passed
                                const isNext = idx === 1; // Second stop is next
                                
                                return (
                                    <div key={stop.id} className="flex gap-4 relative">
                                        <div className={`
                                            relative z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 bg-white
                                            ${isPassed ? 'border-green-500 text-green-500' : ''}
                                            ${isNext ? 'border-yellow-500 text-yellow-500 ring-4 ring-yellow-100' : ''}
                                            ${!isPassed && !isNext ? 'border-slate-300 text-slate-300' : ''}
                                        `}>
                                            {isPassed ? <CheckCircle2 size={14} fill="currentColor" className="text-white" /> : <Circle size={10} fill="currentColor" />}
                                        </div>
                                        <div>
                                            <p className={`text-sm font-bold ${isPassed || isNext ? 'text-slate-900' : 'text-slate-400'}`}>
                                                {stop.name}
                                            </p>
                                            <p className="text-xs text-slate-500 mt-0.5">{stop.time}</p>
                                            {isNext && isBusActive && (
                                                <span className="inline-block mt-2 px-2 py-0.5 bg-yellow-100 text-yellow-800 text-[10px] font-bold uppercase rounded-sm">
                                                    Next Stop
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Driver Card */}
            <Card className="border-slate-200 shadow-md bg-gradient-to-br from-slate-900 to-slate-800 text-white overflow-hidden">
                <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="h-14 w-14 rounded-full border-2 border-yellow-500 bg-slate-700 overflow-hidden">
                             {/* Placeholder avatar */}
                             <div className="w-full h-full flex items-center justify-center bg-slate-600 text-xl font-bold">JO</div>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Your Driver</p>
                            <h3 className="text-lg font-bold text-white">John Omondi</h3>
                            <div className="flex items-center gap-1 text-xs text-green-400 mt-1">
                                <ShieldCheck size={12} /> Verified & Vetted
                            </div>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-3">
                        <button className="flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold py-3 rounded-xl transition-colors">
                            <Phone size={18} /> Call
                        </button>
                        <button className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3 rounded-xl transition-colors backdrop-blur-sm">
                            Message
                        </button>
                    </div>
                </CardContent>
            </Card>

        </div>
      </div>
    </div>
  );
};
