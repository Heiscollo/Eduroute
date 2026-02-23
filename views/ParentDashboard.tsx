import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { MOCK_STUDENTS, MOCK_BUSES, MOCK_ROUTES } from '../constants';
import { MapVisualizer } from '../components/MapVisualizer';
import { StudentStatus } from '../types';
import { MapPin, Clock, Phone, Bus, User, ShieldCheck } from 'lucide-react';

export const ParentDashboard: React.FC = () => {
  // Mock data retrieval for logged in parent's child
  const child = MOCK_STUDENTS[0]; 
  const bus = MOCK_BUSES.find(b => b.id === child.busId);
  const route = MOCK_ROUTES.find(r => r.id === bus?.routeId);
  
  const getStatusColor = (status: StudentStatus) => {
    switch(status) {
        case StudentStatus.ON_BUS: return 'text-green-600 bg-green-100';
        case StudentStatus.WAITING: return 'text-yellow-600 bg-yellow-100';
        case StudentStatus.DROPPED_OFF: return 'text-slate-600 bg-slate-100';
        default: return 'text-red-600 bg-red-100';
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
         <div>
            <h1 className="text-2xl font-bold text-slate-900">Parent Portal</h1>
            <p className="text-slate-500">Tracking for <span className="font-semibold text-slate-800">{child.name}</span></p>
         </div>
         <div className={`px-4 py-2 rounded-full font-bold text-sm flex items-center gap-2 ${getStatusColor(child.status)}`}>
            {child.status === StudentStatus.ON_BUS && <Bus size={16} />}
            {child.status === StudentStatus.WAITING && <Clock size={16} />}
            {child.status === StudentStatus.DROPPED_OFF && <MapPin size={16} />}
            Status: {child.status.replace('_', ' ')}
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Tracking Map */}
        <Card className="lg:col-span-2 min-h-[400px] flex flex-col">
            <CardHeader className="border-b border-slate-100">
                <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center gap-2">
                        <MapPin className="text-yellow-500" size={20} />
                        Live Tracker
                    </CardTitle>
                    <div className="text-sm font-medium text-slate-500">
                        ETA Home: <span className="text-slate-900">15 mins</span>
                    </div>
                </div>
            </CardHeader>
            <div className="flex-1 relative bg-slate-100 rounded-b-xl overflow-hidden">
                <MapVisualizer route={route} busProgress={65} isLive={true} className="absolute inset-0 h-full w-full" />
            </div>
        </Card>

        {/* Info Sidebar */}
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Trip Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                        <div className="text-sm text-slate-500">Bus Number</div>
                        <div className="font-semibold text-slate-900">{bus?.plateNumber}</div>
                    </div>
                    <div className="flex justify-between items-center pb-4 border-b border-slate-50">
                        <div className="text-sm text-slate-500">Route</div>
                        <div className="font-semibold text-slate-900 text-right">{route?.name}</div>
                    </div>
                     <div className="flex justify-between items-center">
                        <div className="text-sm text-slate-500">Next Stop</div>
                        <div className="font-semibold text-slate-900 text-right">Westlands Stage</div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Driver Info</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center">
                            <User size={24} className="text-slate-500" />
                        </div>
                        <div>
                            <div className="font-bold text-slate-900">John Omondi</div>
                            <div className="text-xs text-green-600 flex items-center gap-1">
                                <ShieldCheck size={12} /> Verified Driver
                            </div>
                        </div>
                    </div>
                    <button className="w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 rounded-lg transition-colors">
                        <Phone size={16} /> Contact Driver
                    </button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
};
