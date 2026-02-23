
export enum UserRole {
  ADMIN = 'ADMIN',
  DRIVER = 'DRIVER',
  PARENT = 'PARENT'
}

export enum StudentStatus {
  WAITING = 'WAITING',
  ON_BUS = 'ON_BUS',
  DROPPED_OFF = 'DROPPED_OFF',
  ABSENT = 'ABSENT'
}

export enum PaymentMethod {
  MPESA = 'MPESA',
  CHEQUE = 'CHEQUE',
  CASH = 'CASH'
}

export enum PaymentStatus {
  PAID = 'PAID',
  PENDING = 'PENDING',
  OVERDUE = 'OVERDUE'
}

export interface Invoice {
  id: string;
  studentId: string;
  term: string;
  amount: number;
  dueDate: string;
  status: PaymentStatus;
  items: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  address: string;
  status: StudentStatus;
  parentId: string;
  busId: string;
}

export interface RouteStop {
  id: string;
  name: string;
  time: string;
  lat: number;
  lng: number;
}

export interface BusRoute {
  id: string;
  name: string;
  stops: RouteStop[];
}

export interface Bus {
  id: string;
  plateNumber: string;
  driverId: string | null;
  routeId: string | null;
  capacity: number;
  currentLat?: number;
  currentLng?: number;
  status: 'ACTIVE' | 'MAINTENANCE' | 'IDLE';
}
