
export enum Role {
  STUDENT = 'STUDENT',
  PARENT = 'PARENT',
  TEACHER = 'TEACHER',
  PRINCIPAL = 'PRINCIPAL',
  OFFICE = 'OFFICE'
}

export interface User {
  id: string;
  name: string;
  role: Role;
  mobile: string;
  avatar: string;
  class?: string;
  subjects?: string[];
  parentId?: string;
  studentId?: string; // For parents to link to child
}

export interface Homework {
  id: string;
  subject: string;
  title: string;
  description: string;
  dueDate: string;
  assignedBy: string;
  status: 'PENDING' | 'SUBMITTED' | 'GRADED';
  submission?: string;
  grade?: string;
  feedback?: string;
}

export interface GradeRecord {
  id: string;
  studentId: string;
  subject: string;
  score: number;
  total: number;
  term: string;
  date: string;
}

export interface FeeRecord {
  id: string;
  studentId: string;
  amount: number;
  dueDate: string;
  status: 'PAID' | 'UNPAID' | 'PARTIAL';
  description: string;
  receiptUrl?: string;
}

export interface Notice {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'GENERAL' | 'EXAM' | 'FEES' | 'EVENT';
}
