
import React from 'react';
import { User } from '../types';
import { LogOut, Bell, Search, Menu } from 'lucide-react';

interface HeaderProps {
  user: User;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="h-20 bg-white/20 backdrop-blur-xl border-b border-white/10 px-4 md:px-10 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center md:hidden">
        <Menu className="h-6 w-6 text-white mr-4" />
        <span className="font-black text-white text-lg uppercase tracking-tighter">EduSphere</span>
      </div>

      <div className="hidden md:flex items-center bg-white/20 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-3 w-96 group focus-within:w-[450px] transition-all duration-500 shadow-inner">
        <Search className="h-4 w-4 text-white/60 group-focus-within:text-white transition-colors" />
        <input 
          type="text" 
          placeholder="Type to search school hub..." 
          className="bg-transparent border-none focus:ring-0 text-sm ml-3 w-full text-white placeholder:text-white/40 font-bold"
        />
      </div>

      <div className="flex items-center space-x-4 md:space-x-8">
        <button className="relative p-2 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all">
          <Bell className="h-5 w-5 text-white" />
          <span className="absolute top-2 right-2 h-2.5 w-2.5 bg-rose-500 rounded-full border-2 border-slate-900 shadow-sm"></span>
        </button>
        
        <div className="h-8 w-px bg-white/10 mx-2 hidden md:block"></div>
        
        <div className="flex items-center space-x-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-white leading-none uppercase tracking-tighter">{user.name}</p>
            <p className="text-[10px] font-bold text-white/50 mt-1 uppercase tracking-widest">{user.id}</p>
          </div>
          <div className="relative group cursor-pointer">
             <img src={user.avatar} alt={user.name} className="h-12 w-12 rounded-2xl border-2 border-white/20 object-cover shadow-xl group-hover:scale-110 transition-transform" />
             <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-emerald-500 border-2 border-slate-900 rounded-lg"></div>
          </div>
          
          <button 
            onClick={onLogout}
            className="p-3 bg-white/10 hover:bg-rose-500/80 rounded-2xl text-white transition-all shadow-xl shadow-black/10 active:scale-90"
            title="Logout System"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
