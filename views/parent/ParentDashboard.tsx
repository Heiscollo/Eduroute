
import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Calendar, AlertCircle, Phone, FileText, Clock, User, ChevronRight, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PaymentStatus } from '../../types';

export const ParentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { students, invoices } = useData();
  const child = students.find(s => s.parentId === user?.id) || students[0];
  
  // Calculate payments
  const myInvoices = invoices.filter(inv => inv.studentId === child.id);
  const overdueCount = myInvoices.filter(i => i.status === PaymentStatus.OVERDUE).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
       {/* Welcome Banner */}
       <div className="relative bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-3xl p-8 text-slate-900 overflow-hidden shadow-xl">
            <div className="relative z-10">
                <h1 className="text-3xl font-bold mb-2">Karibu, {user?.name.split(' ')[0]}</h1>
                <p className="text-slate-900/80 max-w-lg font-medium">
                    You are viewing the profile for <span className="font-bold text-black">{child.name}</span>. 
                    Manage payments, attendance, and track safety status.
                </p>
            </div>
            {/* Abstract Shapes */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-white rounded-full mix-blend-overlay opacity-20 filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Payment Status Card - Highlighted */}
            <Card className={`border-l-4 shadow-md hover:shadow-lg transition-shadow cursor-pointer ${overdueCount > 0 ? 'border-orange-500' : 'border-green-500'}`}>
                <CardContent className="p-6 h-full flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${overdueCount > 0 ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'} p-3 rounded-xl`}>
                                <Wallet size={24} />
                            </div>
                            {overdueCount > 0 && (
                                <span className="text-xs font-bold uppercase text-white bg-orange-500 px-2 py-1 rounded-full animate-pulse">Action Needed</span>
                            )}
                        </div>
                        <p className="text-slate-500 text-sm font-medium">School Fees</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">
                            {overdueCount > 0 ? `${overdueCount} Overdue` : 'All Clear'}
                        </h3>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100">
                        <Link to="/parent/payments" className={`${overdueCount > 0 ? 'text-orange-600' : 'text-green-600'} font-bold text-sm flex items-center hover:underline`}>
                            Manage Payments <ChevronRight size={16} />
                        </Link>
                    </div>
                </CardContent>
            </Card>

            {/* Attendance Card */}
            <Card className="border-l-4 border-l-slate-400 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6 h-full flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <div className="bg-slate-100 p-3 rounded-xl text-slate-700">
                                <Calendar size={24} />
                            </div>
                        </div>
                        <p className="text-slate-500 text-sm font-medium">Attendance Rate</p>
                        <h3 className="text-2xl font-bold text-slate-900 mt-1">
                            98% <span className="text-sm font-normal text-slate-400">Present</span>
                        </h3>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100">
                         <button className="text-slate-600 font-bold text-sm flex items-center hover:text-slate-900">
                            View Report <ChevronRight size={16} />
                        </button>
                    </div>
                </CardContent>
            </Card>

             {/* Alerts Card */}
             <Card className="border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6 h-full flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <div className="bg-blue-100 p-3 rounded-xl text-blue-700">
                                <AlertCircle size={24} />
                            </div>
                        </div>
                        <p className="text-slate-500 text-sm font-medium">Notices</p>
                        <h3 className="text-lg font-bold text-slate-900 mt-1 leading-tight">
                            School closing early on Friday 24th
                        </h3>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-100">
                         <button className="text-blue-600 font-bold text-sm flex items-center hover:underline">
                            Read More <ChevronRight size={16} />
                        </button>
                    </div>
                </CardContent>
            </Card>
       </div>

       {/* Quick Actions */}
       <div>
            <h2 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link to="/parent/track" className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-yellow-400 hover:shadow-md transition-all group">
                    <div className="flex items-center gap-3">
                        <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-yellow-100 transition-colors">
                            <Clock size={20} className="text-slate-600 group-hover:text-yellow-700" />
                        </div>
                        <span className="font-semibold text-slate-700 group-hover:text-slate-900">Track School Bus</span>
                    </div>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-yellow-500" />
                </Link>
                
                <Link to="/parent/payments" className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:border-green-400 hover:shadow-md transition-all group">
                     <div className="flex items-center gap-3">
                        <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-green-100 transition-colors">
                            <FileText size={20} className="text-slate-600 group-hover:text-green-700" />
                        </div>
                        <span className="font-semibold text-slate-700 group-hover:text-slate-900">Pay School Fees</span>
                    </div>
                    <ChevronRight size={18} className="text-slate-300 group-hover:text-green-500" />
                </Link>
            </div>
       </div>
    </div>
  );
};
