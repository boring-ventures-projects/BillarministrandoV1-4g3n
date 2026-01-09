export enum TableType {
  POOL = 'POOL',
  SNOOKER = 'SNOOKER',
  CAROM = 'CAROM',
}

export enum TableStatus {
  AVAILABLE = 'AVAILABLE',
  OCCUPIED = 'OCCUPIED',
  MAINTENANCE = 'MAINTENANCE',
  RESERVED = 'RESERVED',
}

export interface Table {
  id: string;
  number: number;
  name: string;
  type: TableType;
  status: TableStatus;
  hourlyRate: number;
  companyId: string;
  createdAt: string;
  updatedAt: string;
}

export enum SessionStatus {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
}

export interface Session {
  id: string;
  tableId: string;
  table?: Table;
  companyId: string;
  startTime: string;
  endTime?: string;
  amount: number;
  status: SessionStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  companyId: string;
  createdAt: string;
  updatedAt: string;
} 