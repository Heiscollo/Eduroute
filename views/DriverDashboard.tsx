import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_ROUTES, MOCK_STUDENTS, MOCK_BUSES } from '../constants';
import { MapVisualizer } from '../components/MapVisualizer';
import { StudentStatus } from '../types';
import { CheckCircle, MapPin, Clock, XCircle, Navigation, PlayCircle, StopCircle } from 'lucide-react';

export const DriverDashboard: React.FC = () => {
  const currentBus = MOCK_BUSES[0];
  const currentRoute = MOCK_ROUTES.find(r => r.id === currentBus.routeId);
  const [isTripActive, setIsTripActive] = useState(false);
  const [students, setStudents] = useState(MOCK_STUDENTS.filter(s => s.busId === currentBus.id));

  // Sort students: Waiting first, then On Bus, then Dropped
  const sortedStudents = [...students].sort((a, b) => {
    const priority = { [StudentStatus.WAITING]: 0, [StudentStatus.ON_BUS]: 1, [StudentStatus.DROPPED_OFF]: 2, [StudentStatus.ABSENT]: 3 };
    return priority[a.status] - priority[b.status];
  });

  const toggleStudentStatus = (studentId: string) => {
    if (!isTripActive) return;

    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;
      
      let nextStatus = s.status;
      if (s.status === StudentStatus.WAITING) nextStatus = StudentStatus.ON_BUS;
      else if (s.status === StudentStatus.ON_BUS) nextStatus = StudentStatus.DROPPED_OFF;
      
      return { ...s, status: nextStatus };
    }));
  };

  const markAbsent = (studentId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isTripActive) return;
    setStudents(prev => prev.map(s => s.id === studentId ? { ...s, status: StudentStatus.ABSENT } : s));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-100px)]">
      {/* Left Column: Route Info & Controls */}
      <div className="lg:col-span-1 space-y-6 flex flex-col h-full">
        <Card className="flex-shrink-0">
          <CardHeader>
            <CardTitle>Trip Control</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
               <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase tracking-wide font-bold mb-1">Assigned Route</p>
                  <p className="font-semibold text-lg text-slate-900 flex items-center gap-2">
                     <Navigation className="h-5 w-5 text-yellow-500" />
                     {currentRoute?.name}
                  </p>
                  <p className="text-sm text-slate-500 mt-1">Bus: {currentBus.plateNumber}</p>
               </div>

               {isTripActive ? (
                 <Button variant="danger" size="lg" className="w-full py-6 text-lg" onClick={() => setIsTripActive(false)}>
                    <StopCircle className="mr-2 h-6 w-6" /> End Trip
                 </Button>
               ) : (
                 <Button variant="primary" size="lg" className="w-full py-6 text-lg" onClick={() => setIsTripActive(true)}>
                    <PlayCircle className="mr-2 h-6 w-6" /> Start Trip
                 </Button>
               )}
            </div>
          </CardContent>
        </Card>

        {/* Live Map Preview */}
        <Card className="flex-1 flex flex-col min-h-[300px]">
             <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                    <CardTitle>Route Navigation</CardTitle>
                    {isTripActive && <span className="animate-pulse flex h-3 w-3 rounded-full bg-green-500"></span>}
                </div>
             </CardHeader>
             <div className="flex-1 relative bg-slate-100 m-4 mt-0 rounded-lg overflow-hidden border border-slate-200">
                <MapVisualizer route={currentRoute} busProgress={isTripActive ? 30 : 0} isLive={isTripActive} className="absolute inset-0 h-full w-full" />
             </div>
        </Card>
      </div>

      {/* Right Column: Student List */}
      <div className="lg:col-span-2 flex flex-col h-full overflow-hidden">
        <Card className="h-full flex flex-col">
          <CardHeader className="border-b border-slate-100 bg-white z-10">
            <div className="flex justify-between items-center">
                <CardTitle>Student Manifest</CardTitle>
                <div className="text-sm text-slate-500">
                    {students.filter(s => s.status === StudentStatus.ON_BUS).length} / {students.length} On Board
                </div>
            </div>
          </CardHeader>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
             {sortedStudents.map(student => {
               const isComplete = student.status === StudentStatus.DROPPED_OFF || student.status === StudentStatus.ABSENT;
               return (
                 <div 
                    key={student.id}
                    onClick={() => toggleStudentStatus(student.id)}
                    className={`
                        relative group flex items-center justify-between p-4 rounded-lg border transition-all cursor-pointer select-none
                        ${student.status === StudentStatus.WAITING ? 'bg-white border-slate-200 hover:border-yellow-400 hover:shadow-md' : ''}
                        ${student.status === StudentStatus.ON_BUS ? 'bg-green-50 border-green-200' : ''}
                        ${student.status === StudentStatus.DROPPED_OFF ? 'bg-slate-50 border-slate-100 opacity-75' : ''}
                        ${student.status === StudentStatus.ABSENT ? 'bg-red-50 border-red-100 opacity-75' : ''}
                    `}
                 >
                    <div className="flex items-center gap-4">
                        <div className={`
                            h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm
                            ${student.status === StudentStatus.WAITING ? 'bg-yellow-100 text-yellow-700' : ''}
                            ${student.status === StudentStatus.ON_BUS ? 'bg-green-100 text-green-700' : ''}
                            ${student.status === StudentStatus.DROPPED_OFF ? 'bg-slate-200 text-slate-600' : ''}
                            ${student.status === StudentStatus.ABSENT ? 'bg-red-100 text-red-600' : ''}
                        `}>
                            {student.name.charAt(0)}
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-900">{student.name}</h4>
                            <p className="text-xs text-slate-500 flex items-center gap-1">
                                <MapPin size={12} /> {student.address}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className={`text-xs font-bold px-2 py-1 rounded-full uppercase
                            ${student.status === StudentStatus.WAITING ? 'bg-yellow-100 text-yellow-800' : ''}
                            ${student.status === StudentStatus.ON_BUS ? 'bg-green-100 text-green-800' : ''}
                            ${student.status === StudentStatus.DROPPED_OFF ? 'bg-slate-200 text-slate-600' : ''}
                            ${student.status === StudentStatus.ABSENT ? 'bg-red-100 text-red-600' : ''}
                        `}>
                            {student.status.replace('_', ' ')}
                        </span>
                        
                        {!isComplete && isTripActive && (
                             <button 
                                onClick={(e) => markAbsent(student.id, e)}
                                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                title="Mark Absent"
                             >
                                <XCircle size={20} />
                             </button>
                        )}
                        {student.status === StudentStatus.DROPPED_OFF && <CheckCircle size={20} className="text-green-500" />}
                    </div>
                 </div>
               );
             })}

             {!isTripActive && (
                 <div className="flex flex-col items-center justify-center h-40 text-slate-400 text-center">
                    <Navigation className="h-10 w-10 mb-2 opacity-20" />
                    <p>Start the trip to manage student pickups.</p>
                 </div>
             )}
          </div>
        </Card>
      </div>
    </div>
  );
};
