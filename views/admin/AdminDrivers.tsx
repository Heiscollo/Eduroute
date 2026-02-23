import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useData } from '../../context/DataContext';
import { User, Phone, Mail, Award, Bus } from 'lucide-react';

export const AdminDrivers: React.FC = () => {
  const { users, buses } = useData();
  const drivers = users.filter(u => u.role === 'DRIVER');

  const getDriverBus = (driverId: string) => {
    return buses.find(b => b.driverId === driverId)?.plateNumber || 'Unassigned';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
       <div className="flex justify-between items-center">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Driver Roster</h1>
           <p className="text-slate-500">Manage driver assignments and details.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {drivers.map(driver => (
            <Card key={driver.id} className="overflow-hidden border-slate-200 hover:border-yellow-400 transition-colors">
                <div className="h-24 bg-slate-900 relative">
                     <div className="absolute -bottom-8 left-6">
                        <div className="h-16 w-16 rounded-xl border-4 border-white bg-white overflow-hidden shadow-sm">
                            <img src={driver.avatar} alt={driver.name} className="h-full w-full object-cover" />
                        </div>
                     </div>
                </div>
                <div className="pt-10 px-6 pb-6">
                    <h3 className="text-lg font-bold text-slate-900">{driver.name}</h3>
                    <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">
                        <Award size={14} className="text-yellow-500" /> Senior Driver
                    </p>

                    <div className="space-y-3">
                         <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                            <Mail size={16} /> {driver.email}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                            <Phone size={16} /> +254 712 345 678
                        </div>
                         <div className="flex items-center gap-3 text-sm font-medium text-slate-900 bg-yellow-50 p-2 rounded-lg border border-yellow-100">
                            <Bus size={16} className="text-yellow-600" /> 
                            Bus: {getDriverBus(driver.id)}
                        </div>
                    </div>
                </div>
            </Card>
        ))}
      </div>
    </div>
  );
};
