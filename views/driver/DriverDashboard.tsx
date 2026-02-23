import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { ClipboardCheck, Fuel, AlertTriangle, Calendar, Settings, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const DriverDashboard: React.FC = () => {
  const { user } = useAuth();
  const { buses } = useData();
  const myBus = buses.find(b => b.driverId === user?.id) || buses[0];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
       {/* Driver Greeting Banner */}
       <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 mb-2">Jambo, {user?.name.split(' ')[0]}</h1>
                <p className="text-slate-500">
                    Ready for the road? You are assigned to <span className="font-bold text-slate-900">{myBus.plateNumber}</span> today.
                </p>
            </div>
            <Link to="/driver/route" className="px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold rounded-xl shadow-lg shadow-yellow-500/30 transition-all transform hover:scale-105 flex items-center gap-2">
                Start Route <ArrowRight size={20} />
            </Link>
       </div>

       {/* Daily Checklist */}
       <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <ClipboardCheck className="text-green-600" /> Pre-Trip Checklist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Tire Pressure', status: 'Checked', color: 'green' },
                    { label: 'Engine Oil', status: 'Checked', color: 'green' },
                    { label: 'Fuel Level', status: '75%', color: 'blue' },
                    { label: 'Safety Gear', status: 'Pending', color: 'orange' },
                ].map((item, idx) => (
                    <Card key={idx} className="border-slate-200 hover:border-yellow-400 transition-colors cursor-pointer group">
                        <CardContent className="p-4 flex flex-col gap-2">
                            <span className="text-sm text-slate-500 font-medium">{item.label}</span>
                            <div className="flex items-center justify-between">
                                <span className={`text-lg font-bold text-${item.color}-600`}>{item.status}</span>
                                <div className={`h-3 w-3 rounded-full bg-${item.color}-500 group-hover:animate-ping`}></div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Shift Schedule */}
            <Card className="border-slate-200 h-full">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                        <Calendar size={20} className="text-blue-500" /> Today's Schedule
                    </h3>
                    <span className="text-xs font-bold bg-blue-50 text-blue-600 px-2 py-1 rounded">2 Shifts</span>
                </div>
                <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                        <div className="p-5 flex items-center gap-4 bg-slate-50/50">
                            <div className="text-center min-w-[60px]">
                                <span className="block text-sm font-bold text-slate-900">06:00</span>
                                <span className="text-xs text-slate-400">AM</span>
                            </div>
                            <div className="h-10 w-1 bg-yellow-400 rounded-full"></div>
                            <div>
                                <h4 className="font-bold text-slate-800">Morning Pickups</h4>
                                <p className="text-sm text-slate-500">Route A - Westlands</p>
                            </div>
                            <span className="ml-auto text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">Active</span>
                        </div>
                        <div className="p-5 flex items-center gap-4">
                            <div className="text-center min-w-[60px]">
                                <span className="block text-sm font-bold text-slate-900">15:30</span>
                                <span className="text-xs text-slate-400">PM</span>
                            </div>
                            <div className="h-10 w-1 bg-slate-200 rounded-full"></div>
                            <div>
                                <h4 className="font-bold text-slate-800">Afternoon Drop-offs</h4>
                                <p className="text-sm text-slate-500">Route A - Westlands</p>
                            </div>
                            <span className="ml-auto text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-full">Upcoming</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Quick Tools */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all text-left group">
                    <div className="bg-orange-100 w-12 h-12 rounded-xl flex items-center justify-center text-orange-600 mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                        <Fuel size={24} />
                    </div>
                    <h3 className="font-bold text-slate-900">Log Fuel</h3>
                    <p className="text-sm text-slate-500 mt-1">Record refuelling receipt</p>
                </button>

                <button className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all text-left group">
                    <div className="bg-red-100 w-12 h-12 rounded-xl flex items-center justify-center text-red-600 mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
                        <AlertTriangle size={24} />
                    </div>
                    <h3 className="font-bold text-slate-900">Report Issue</h3>
                    <p className="text-sm text-slate-500 mt-1">Maintenance or breakdowns</p>
                </button>
                
                 <button className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all text-left group sm:col-span-2">
                    <div className="bg-slate-100 w-12 h-12 rounded-xl flex items-center justify-center text-slate-600 mb-4 group-hover:bg-slate-800 group-hover:text-white transition-colors">
                        <Settings size={24} />
                    </div>
                    <h3 className="font-bold text-slate-900">Account Settings</h3>
                    <p className="text-sm text-slate-500 mt-1">Update phone number or password</p>
                </button>
            </div>
       </div>
    </div>
  );
};
