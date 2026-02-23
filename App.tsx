import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { Login } from './views/Login';
import { Layout } from './components/Layout';
import { AdminDashboard } from './views/AdminDashboard'; // Overview
import { AdminFleet } from './views/admin/AdminFleet';
import { AdminDrivers } from './views/admin/AdminDrivers';
import { AdminRoutes } from './views/admin/AdminRoutes';
import { DriverDashboard } from './views/driver/DriverDashboard';
import { DriverRoute } from './views/driver/DriverRoute';
import { ParentDashboard } from './views/parent/ParentDashboard';
import { ParentTracking } from './views/parent/ParentTracking';
import { ParentPayments } from './views/parent/ParentPayments';
import { UserRole } from './types';
import { Loader } from './components/ui/Loader';

// Protected Route Component
const ProtectedRoute: React.FC<{ allowedRoles: UserRole[] }> = ({ allowedRoles }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loader fullScreen />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    if (user.role === UserRole.ADMIN) return <Navigate to="/admin" replace />;
    if (user.role === UserRole.DRIVER) return <Navigate to="/driver" replace />;
    if (user.role === UserRole.PARENT) return <Navigate to="/parent" replace />;
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={[UserRole.ADMIN]} />}>
                <Route path="/admin" element={<Layout><AdminDashboard /></Layout>} />
                <Route path="/admin/buses" element={<Layout><AdminFleet /></Layout>} />
                <Route path="/admin/drivers" element={<Layout><AdminDrivers /></Layout>} />
                <Route path="/admin/routes" element={<Layout><AdminRoutes /></Layout>} />
            </Route>

            {/* Driver Routes */}
            <Route element={<ProtectedRoute allowedRoles={[UserRole.DRIVER]} />}>
                <Route path="/driver" element={<Layout><DriverDashboard /></Layout>} />
                <Route path="/driver/route" element={<Layout><DriverRoute /></Layout>} /> 
            </Route>

            {/* Parent Routes */}
            <Route element={<ProtectedRoute allowedRoles={[UserRole.PARENT]} />}>
                <Route path="/parent" element={<Layout><ParentDashboard /></Layout>} />
                <Route path="/parent/track" element={<Layout><ParentTracking /></Layout>} />
                <Route path="/parent/payments" element={<Layout><ParentPayments /></Layout>} />
            </Route>

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    )
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <HashRouter>
          <AppRoutes />
        </HashRouter>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
