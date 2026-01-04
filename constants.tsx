
import { Role, User, Homework, GradeRecord, FeeRecord, Notice } from './types';

export const MOCK_USERS: User[] = [
  { id: '111', name: 'SAAD', role: Role.STUDENT, mobile: '222', avatar: 'https://avatar.iran.liara.run/public/boy?username=saad', class: '10A', subjects: ['Mathematics', 'Science', 'History'], parentId: 'PAR001' },
  { id: '333', name: 'SSS', role: Role.TEACHER, mobile: '444', avatar: 'https://avatar.iran.liara.run/public/girl?username=sss', subjects: ['Mathematics', 'Science'] },
  { id: '555', name: 'DD', role: Role.PARENT, mobile: '666', avatar: 'https://avatar.iran.liara.run/public/boy?username=dd', studentId: '111' },
  { id: 'STU001', name: 'Arjun Sharma', role: Role.STUDENT, mobile: '9876543210', avatar: 'https://picsum.photos/seed/arjun/200', class: '10A', subjects: ['Mathematics', 'Science', 'History'], parentId: 'PAR001' },
  { id: 'PAR001', name: 'Rajesh Sharma', role: Role.PARENT, mobile: '9876543211', avatar: 'https://picsum.photos/seed/rajesh/200', studentId: '111' },
  { id: 'TEA001', name: 'Dr. Neha Gupta', role: Role.TEACHER, mobile: '9876543212', avatar: 'https://picsum.photos/seed/neha/200', subjects: ['Mathematics', 'Physics'] },
  { id: 'PRI001', name: 'Principal V. K. Singh', role: Role.PRINCIPAL, mobile: '9876543213', avatar: 'https://picsum.photos/seed/vks/200' },
  { id: 'OFF001', name: 'School Admin Desk', role: Role.OFFICE, mobile: '9876543214', avatar: 'https://picsum.photos/seed/admin/200' },
];

export const MOCK_HOMEWORKS: Homework[] = [
  { id: 'HW001', subject: 'Mathematics', title: 'Calculus Basics', description: 'Solve problems 1-10 from Page 45 of your textbook.', dueDate: '2023-12-15', assignedBy: 'TEA001', status: 'PENDING' },
  { id: 'HW002', subject: 'Science', title: 'Periodic Table', description: 'Draw the first 20 elements and their configurations.', dueDate: '2023-12-10', assignedBy: 'TEA002', status: 'SUBMITTED', submission: 'I have drawn the table in my notebook.' },
];

export const MOCK_GRADES: GradeRecord[] = [
  { id: 'G001', studentId: '111', subject: 'Mathematics', score: 85, total: 100, term: 'Term 1', date: '2023-10-01' },
  { id: 'G002', studentId: '111', subject: 'Mathematics', score: 92, total: 100, term: 'Term 2', date: '2023-11-15' },
  { id: 'G003', studentId: '111', subject: 'Science', score: 78, total: 100, term: 'Term 1', date: '2023-10-02' },
  { id: 'G004', studentId: '111', subject: 'Science', score: 88, total: 100, term: 'Term 2', date: '2023-11-16' },
  { id: 'G005', studentId: 'STU001', subject: 'Mathematics', score: 85, total: 100, term: 'Term 1', date: '2023-10-01' },
  { id: 'G006', studentId: 'STU001', subject: 'Mathematics', score: 92, total: 100, term: 'Term 2', date: '2023-11-15' },
];

export const MOCK_FEES: FeeRecord[] = [
  { id: 'F001', studentId: '111', amount: 5000, dueDate: '2023-12-01', status: 'PAID', description: 'Quarterly Tuition Fee', receiptUrl: '#' },
  { id: 'F002', studentId: '111', amount: 2000, dueDate: '2024-01-01', status: 'UNPAID', description: 'Exam Fee' },
  { id: 'F003', studentId: 'STU001', amount: 5000, dueDate: '2023-12-01', status: 'PAID', description: 'Quarterly Tuition Fee', receiptUrl: '#' },
];

export const MOCK_NOTICES: Notice[] = [
  { id: 'N001', title: 'Winter Vacation', content: 'School will remain closed from Dec 24 to Jan 2.', date: '2023-12-01', category: 'GENERAL' },
  { id: 'N002', title: 'Fee Payment Reminder', content: 'Kindly clear the dues for Term 2 before Dec 15.', date: '2023-12-05', category: 'FEES' },
];
