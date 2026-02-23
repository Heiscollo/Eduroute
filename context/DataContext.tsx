
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Bus, BusRoute, Student, User, Invoice, PaymentStatus } from '../types';
import { MOCK_BUSES, MOCK_ROUTES, MOCK_STUDENTS, MOCK_USERS, MOCK_INVOICES } from '../constants';

interface DataContextType {
  buses: Bus[];
  routes: BusRoute[];
  students: Student[];
  users: User[];
  invoices: Invoice[];
  addBus: (bus: Bus) => void;
  updateBusStatus: (busId: string, status: Bus['status']) => void;
  updateBusLocation: (busId: string, lat: number, lng: number) => void;
  deleteBus: (busId: string) => void;
  markInvoicePaid: (invoiceId: string) => void;
  getBusById: (id: string) => Bus | undefined;
  getRouteById: (id: string) => BusRoute | undefined;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [buses, setBuses] = useState<Bus[]>(MOCK_BUSES);
  const [routes, setRoutes] = useState<BusRoute[]>(MOCK_ROUTES);
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);

  const addBus = (bus: Bus) => {
    setBuses(prev => [...prev, bus]);
  };

  const updateBusStatus = (busId: string, status: Bus['status']) => {
    setBuses(prev => prev.map(b => b.id === busId ? { ...b, status } : b));
  };

  const updateBusLocation = (busId: string, lat: number, lng: number) => {
    setBuses(prev => prev.map(b => b.id === busId ? { ...b, currentLat: lat, currentLng: lng } : b));
  };

  const deleteBus = (busId: string) => {
    setBuses(prev => prev.filter(b => b.id !== busId));
  };

  const markInvoicePaid = (invoiceId: string) => {
    setInvoices(prev => prev.map(inv => inv.id === invoiceId ? { ...inv, status: PaymentStatus.PAID } : inv));
  };

  const getBusById = (id: string) => buses.find(b => b.id === id);
  const getRouteById = (id: string) => routes.find(r => r.id === id);

  return (
    <DataContext.Provider value={{ 
      buses, 
      routes, 
      students, 
      users, 
      invoices,
      addBus, 
      updateBusStatus, 
      updateBusLocation,
      deleteBus,
      markInvoicePaid,
      getBusById,
      getRouteById
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
