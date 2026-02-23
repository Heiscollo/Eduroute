import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { useData } from '../context/DataContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { Bus, Users, MapPin, AlertTriangle, Activity } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { buses, users, routes } = useData();

  const activeBuses = buses.filter(b => b.status === 'ACTIVE').length;
  const maintenanceBuses = buses.filter(b => b.status === 'MAINTENANCE').length;
  const driverCount = users.filter(u => u.role === 'DRIVER').length;
  
  const stats = [
    { label: 'Total Fleet', value: buses.length.toString(), icon: Bus, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Drivers', value: driverCount.toString(), icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Total Routes', value: routes.length.toString(), icon: MapPin, color: 'text-purple-600', bg: 'bg-purple-50' },
    { label: 'In Maintenance', value: maintenanceBuses.toString(), icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  // Derive simple chart data from routes
  const chartData = routes.map(r => ({
    name: r.name.split('-')[0].trim(), // "Route A"
    students: Math.floor(Math.random() * 30) + 20, // Mock dynamic data
    capacity: 50
  }));

  const mockFuelData = [
    { time: '8am', level: 90 },
    { time: '10am', level: 85 },
    { time: '12pm', level: 70 },
    { time: '2pm', level: 65 },
    { time: '4pm', level: 50 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
           <p className="text-slate-500">Real-time insight into school logistics.</p>
        </div>
        <div className="flex items-center gap-2 text-sm bg-white border border-slate-200 text-slate-600 px-3 py-1.5 rounded-full shadow-sm font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            System Live
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="hover:shadow-md transition-shadow">
            <CardContent className="flex items-center p-6">
              <div className={`p-4 rounded-xl ${stat.bg} mr-4`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bus Capacity Chart */}
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>Capacity Utilization by Route</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} tick={{fill: '#64748b'}} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="students" name="Students" fill="#eab308" radius={[6, 6, 0, 0]} barSize={40} />
                <Bar dataKey="capacity" name="Total Capacity" fill="#e2e8f0" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fleet Fuel Trends (Mock) */}
        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle>Fleet Average Fuel Consumption</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockFuelData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                 <XAxis dataKey="time" fontSize={12} tickLine={false} axisLine={false} tick={{fill: '#64748b'}} />
                 <YAxis domain={[0, 100]} fontSize={12} tickLine={false} axisLine={false} tick={{fill: '#64748b'}} />
                 <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                 />
                 <Line type="monotone" dataKey="level" stroke="#3b82f6" strokeWidth={4} dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Activity List */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Fleet Updates</CardTitle>
            <Activity className="text-slate-400 h-5 w-5" />
        </CardHeader>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 font-medium">
                    <tr>
                        <th className="px-6 py-4 rounded-tl-lg">Bus Plate</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Last Update</th>
                        <th className="px-6 py-4 rounded-tr-lg text-right">Location</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {buses.map((bus) => (
                        <tr key={bus.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 font-semibold text-slate-900">{bus.plateNumber}</td>
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                                    bus.status === 'ACTIVE' ? 'bg-green-100 text-green-700' :
                                    bus.status === 'IDLE' ? 'bg-slate-100 text-slate-700' :
                                    'bg-red-100 text-red-700'
                                }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                         bus.status === 'ACTIVE' ? 'bg-green-600' :
                                         bus.status === 'IDLE' ? 'bg-slate-500' :
                                         'bg-red-600'
                                    }`}></span>
                                    {bus.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-slate-500">Just now</td>
                            <td className="px-6 py-4 text-right text-slate-500 font-mono text-xs">
                                {bus.currentLat?.toFixed(4)}, {bus.currentLng?.toFixed(4)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </Card>
    </div>
  );
};
