
import React from 'react';
import { User, Role } from '../types';
import StudentView from './views/StudentView';
import ParentView from './views/ParentView';
import TeacherView from './views/TeacherView';
import PrincipalView from './views/PrincipalView';
import OfficeView from './views/OfficeView';

interface DashboardProps {
  user: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, activeTab, setActiveTab }) => {
  switch (user.role) {
    case Role.STUDENT:
      return <StudentView user={user} activeTab={activeTab} />;
    case Role.PARENT:
      return <ParentView user={user} activeTab={activeTab} />;
    case Role.TEACHER:
      return <TeacherView user={user} activeTab={activeTab} />;
    case Role.PRINCIPAL:
      return <PrincipalView user={user} activeTab={activeTab} />;
    case Role.OFFICE:
      return <OfficeView user={user} activeTab={activeTab} />;
    default:
      return <div className="p-8 text-center text-slate-500 font-bold">Work in Progress...</div>;
  }
};

export default Dashboard;
