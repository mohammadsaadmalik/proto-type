
import React from 'react';
import { Role } from '../types';
import { 
  LayoutDashboard, 
  BookOpen, 
  TrendingUp, 
  MessageSquare, 
  Search, 
  Bell, 
  CreditCard, 
  Users, 
  Settings,
  ClipboardList,
  Sparkles,
  UserSearch
} from 'lucide-react';

interface SidebarProps {
  role: Role;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, onTabChange }) => {
  const menuItems = {
    [Role.STUDENT]: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'homework', label: 'Homework', icon: BookOpen },
      { id: 'performance', label: 'Performance', icon: TrendingUp },
      { id: 'ai-tutor', label: 'AI Tutor', icon: Sparkles },
      { id: 'scholarships', label: 'Scholarships', icon: Search },
    ],
    [Role.PARENT]: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'portfolio', label: 'Portfolio Finder', icon: UserSearch },
      { id: 'child-progress', label: 'Child Progress', icon: TrendingUp },
      { id: 'fees', label: 'Fees & Dues', icon: CreditCard },
      { id: 'notices', label: 'Notices', icon: Bell },
    ],
    [Role.TEACHER]: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'manage-hw', label: 'Assignments', icon: BookOpen },
      { id: 'grades', label: 'Update Grades', icon: ClipboardList },
      { id: 'class-stats', label: 'Analytics', icon: TrendingUp },
    ],
    [Role.PRINCIPAL]: [
      { id: 'dashboard', label: 'Executive Board', icon: LayoutDashboard },
      { id: 'personnel', label: 'Manage Staff', icon: Users },
      { id: 'school-stats', label: 'School Reports', icon: TrendingUp },
      { id: 'notices', label: 'Announcements', icon: Bell },
    ],
    [Role.OFFICE]: [
      { id: 'dashboard', label: 'Admin Hub', icon: LayoutDashboard },
      { id: 'fee-records', label: 'Financials', icon: CreditCard },
      { id: 'documents', label: 'Documents', icon: ClipboardList },
      { id: 'notices', label: 'Notifications', icon: Bell },
    ],
  };

  const currentMenu = menuItems[role] || [];

  return (
    <div className="hidden md:flex md:w-72 flex-col bg-white/70 backdrop-blur-3xl border-r border-white/20 shadow-2xl z-20">
      <div className="p-8 flex items-center space-x-3">
        <div className="bg-gradient-to-tr from-indigo-600 to-indigo-400 p-2.5 rounded-2xl shadow-xl shadow-indigo-600/20">
          <BookOpen className="text-white h-6 w-6" />
        </div>
        <span className="text-2xl font-black text-slate-800 tracking-tighter uppercase">EduSphere</span>
      </div>
      
      <nav className="flex-1 px-6 space-y-2 mt-4">
        {currentMenu.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full group flex items-center space-x-4 px-5 py-4 rounded-[1.5rem] transition-all relative ${
                isActive 
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20' 
                  : 'text-slate-500 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              <item.icon className={`h-5 w-5 transition-colors ${isActive ? 'text-white' : 'group-hover:text-slate-900'}`} />
              <span className={`text-xs font-black uppercase tracking-widest ${isActive ? 'opacity-100' : 'opacity-80'}`}>{item.label}</span>
              {!isActive && (
                <div className="absolute left-0 w-1 h-0 bg-indigo-600 rounded-r-full group-hover:h-6 transition-all duration-300" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-6">
        <div className="bg-white/40 border border-white/40 rounded-3xl p-5 backdrop-blur-md">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Authenticated</p>
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-black text-slate-700 uppercase tracking-tighter">
              {role}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
