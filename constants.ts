
import { User, UserRole, Bus, BusRoute, Student, StudentStatus, Invoice, PaymentStatus } from './types';

// Mock Users
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Sarah Kamau', email: 'admin@school.com', role: UserRole.ADMIN, avatar: 'https://picsum.photos/200' },
  { id: 'u2', name: 'John Omondi', email: 'driver@school.com', role: UserRole.DRIVER, avatar: 'https://picsum.photos/201' },
  { id: 'u3', name: 'Mama Kevin (Emily)', email: 'parent@school.com', role: UserRole.PARENT, avatar: 'https://picsum.photos/202' },
];

// Mock Routes
export const MOCK_ROUTES: BusRoute[] = [
  {
    id: 'r1',
    name: 'Route A - Westlands/Kilimani',
    stops: [
      { id: 's1', name: 'Westlands Stage', time: '06:30 AM', lat: -1.268, lng: 36.805 },
      { id: 's2', name: 'Lavington Mall', time: '06:55 AM', lat: -1.275, lng: 36.775 },
      { id: 's3', name: 'Kilimani Primary', time: '07:30 AM', lat: -1.292, lng: 36.786 },
    ]
  },
  {
    id: 'r2',
    name: 'Route B - Karen/Langata',
    stops: [
      { id: 's4', name: 'Galleria Mall', time: '06:45 AM', lat: -1.345, lng: 36.765 },
      { id: 's5', name: 'Langata Road Apts', time: '07:15 AM', lat: -1.330, lng: 36.780 },
    ]
  }
];

// Mock Buses - Kenyan Plate Format
export const MOCK_BUSES: Bus[] = [
  { id: 'b1', plateNumber: 'KCD 294K', driverId: 'u2', routeId: 'r1', capacity: 40, status: 'ACTIVE', currentLat: -1.270, currentLng: 36.790 },
  { id: 'b2', plateNumber: 'KBZ 101A', driverId: null, routeId: 'r2', capacity: 35, status: 'IDLE', currentLat: -1.340, currentLng: 36.770 },
];

// Mock Students
export const MOCK_STUDENTS: Student[] = [
  { id: 'st1', name: 'Kevin Kamau', grade: '3rd', address: 'Peponi Road, Westlands', status: StudentStatus.WAITING, parentId: 'u3', busId: 'b1' },
  { id: 'st2', name: 'Amani Otieno', grade: '5th', address: 'Riara Road, Kilimani', status: StudentStatus.ON_BUS, parentId: 'u99', busId: 'b1' },
  { id: 'st3', name: 'Brian Kipkorir', grade: '1st', address: 'Mombasa Rd, South C', status: StudentStatus.DROPPED_OFF, parentId: 'u98', busId: 'b2' },
];

// Mock Invoices
export const MOCK_INVOICES: Invoice[] = [
  { 
    id: 'inv-001', 
    studentId: 'st1', 
    term: 'Term 1 2024', 
    amount: 15000, 
    dueDate: '2024-01-15', 
    status: PaymentStatus.PAID,
    items: ['Transport Fee - Zone A', 'Maintenance Levy']
  },
  { 
    id: 'inv-002', 
    studentId: 'st1', 
    term: 'Term 2 2024', 
    amount: 15000, 
    dueDate: '2024-05-10', 
    status: PaymentStatus.OVERDUE,
    items: ['Transport Fee - Zone A']
  },
  { 
    id: 'inv-003', 
    studentId: 'st1', 
    term: 'Term 3 2024', 
    amount: 15000, 
    dueDate: '2024-09-10', 
    status: PaymentStatus.PENDING,
    items: ['Transport Fee - Zone A']
  }
];

export const MOCK_API_DELAY = 800;
