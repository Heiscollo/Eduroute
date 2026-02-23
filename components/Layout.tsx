
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  Bus, 
  Users, 
  MapPin, 
  LogOut, 
  Menu, 
  Navigation,
  UserCircle,
  Wallet
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { EduRouteLogo } from './EduRouteLogo';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return <>{children}</>;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getNavItems = () => {
    switch (user.role) {
      case UserRole.ADMIN:
        return [
          { label: 'Overview', icon: LayoutDashboard, path: '/admin' },
          { label: 'Fleet Management', icon: Bus, path: '/admin/buses' },
          { label: 'Drivers', icon: Users, path: '/admin/drivers' },
          { label: 'Routes', icon: MapPin, path: '/admin/routes' },
        ];
      case UserRole.DRIVER:
        return [
          { label: 'My Dashboard', icon: LayoutDashboard, path: '/driver' },
          { label: 'Current Route', icon: Navigation, path: '/driver/route' },
        ];
      case UserRole.PARENT:
        return [
          { label: 'My Dashboard', icon: LayoutDashboard, path: '/parent' },
          { label: 'Track Bus', icon: MapPin, path: '/parent/track' },
          { label: 'Fees & Payments', icon: Wallet, path: '/parent/payments' },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-screen w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out shadow-2xl
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-full flex flex-col relative overflow-hidden">
          {/* Decorative Circle */}
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-yellow-500 rounded-full opacity-5 blur-3xl pointer-events-none"></div>

          {/* Logo */}
          <div className="p-8 pb-4 flex items-center justify-center lg:justify-start border-b border-slate-800/50">
             <EduRouteLogo textColor="text-white" />
          </div>

          {/* Nav Items */}
          <nav className="flex-1 px-4 py-8 space-y-2">
            {getNavItems().map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 text-sm font-medium group ${
                    isActive 
                      ? 'bg-yellow-500 text-slate-900 shadow-lg shadow-yellow-500/20 font-bold' 
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <item.icon className={`h-5 w-5 transition-transform group-hover:scale-110 ${isActive ? 'text-slate-900' : 'text-slate-500 group-hover:text-yellow-400'}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="p-4 mx-4 mb-4 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 p-0.5">
                 <div className="h-full w-full rounded-full overflow-hidden bg-slate-800">
                    {user.avatar ? (
                        <img src={user.avatar} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                        <UserCircle className="h-full w-full text-slate-400 p-1" />
                    )}
                 </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{user.name}</p>
                <p className="text-xs text-slate-400 capitalize">{user.role.toLowerCase()}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 text-slate-300 hover:bg-red-900/30 hover:text-red-400 transition-colors text-xs font-bold uppercase tracking-wider border border-slate-700 hover:border-red-900/50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden h-screen bg-slate-50 relative">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
            <EduRouteLogo />
            <button onClick={() => setIsSidebarOpen(true)} className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg active:scale-95 transition-transform">
              <Menu className="h-6 w-6" />
            </button>
        </header>
        
        <div className="flex-1 overflow-auto p-4 lg:p-8 scroll-smooth">
          <div className="max-w-6xl mx-auto pb-10">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
