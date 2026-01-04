
import React, { useState } from 'react';
import { Role } from '../types';
import { GraduationCap, Users, UserRound, ShieldAlert, Building2 } from 'lucide-react';

interface LoginProps {
  onLogin: (name: string, id: string, mobile: string, role: Role) => void;
  bgImage?: string;
}

const Login: React.FC<LoginProps> = ({ onLogin, bgImage }) => {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [name, setName] = useState('');
  const [id, setId] = useState('');
  const [mobile, setMobile] = useState('');

  const roles = [
    { type: Role.STUDENT, label: 'Student', icon: GraduationCap, color: 'bg-blue-500' },
    { type: Role.PARENT, label: 'Parent', icon: Users, color: 'bg-green-500' },
    { type: Role.TEACHER, label: 'Teacher', icon: UserRound, color: 'bg-purple-500' },
    { type: Role.PRINCIPAL, label: 'Principal', icon: ShieldAlert, color: 'bg-rose-500' },
    { type: Role.OFFICE, label: 'Office', icon: Building2, color: 'bg-amber-500' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRole && id && name && mobile) {
      onLogin(name, id, mobile, selectedRole);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-transparent overflow-y-auto">
      <div className="max-w-5xl w-full bg-white/70 backdrop-blur-3xl rounded-[3rem] shadow-2xl border border-white/40 overflow-hidden flex flex-col md:flex-row transition-all duration-500 scale-100 animate-in fade-in zoom-in-95 duration-700">
        
        {/* Left Side: Illustration / Branding */}
        <div className="w-full md:w-5/12 bg-indigo-600/80 backdrop-blur-md p-10 md:p-14 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -mr-20 -mt-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-12">
              <div className="bg-white p-2 rounded-2xl shadow-lg">
                < GraduationCap className="h-8 w-8 text-indigo-600" />
              </div>
              <span className="text-2xl font-black tracking-tight uppercase">EduSphere</span>
            </div>
            
            <div className="space-y-6">
              <h1 className="text-4xl font-black leading-tight tracking-tighter">
                Empowering the next generation of leaders.
              </h1>
              <p className="text-indigo-100 text-lg font-medium leading-relaxed opacity-90">
                A unified platform for students, parents, and educators to achieve academic excellence together.
              </p>
              <div className="h-1 w-12 bg-indigo-300 rounded-full"></div>
            </div>
          </div>

          <div className="hidden md:block relative z-10 pt-12">
            <div className="flex -space-x-4 mb-4">
              {[1, 2, 3, 4].map(i => (
                <img key={i} className="w-10 h-10 rounded-full border-4 border-indigo-400" src={`https://picsum.photos/seed/${i + 50}/100`} alt="User" />
              ))}
              <div className="w-10 h-10 rounded-full border-4 border-indigo-400 bg-indigo-500 flex items-center justify-center text-[10px] font-black tracking-tighter">+500</div>
            </div>
            <p className="text-xs font-bold text-indigo-100 uppercase tracking-widest">Global Learning Community</p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full md:w-7/12 p-10 md:p-16 bg-white/40">
          {!selectedRole ? (
            <div className="animate-in slide-in-from-right-8 duration-500">
              <h2 className="text-4xl font-black text-slate-800 mb-2 tracking-tight">Login Portal</h2>
              <p className="text-slate-500 font-medium mb-10 text-lg">Select your institutional role to continue.</p>
              
              <div className="grid grid-cols-1 gap-4">
                {roles.map((r) => (
                  <button
                    key={r.type}
                    onClick={() => setSelectedRole(r.type)}
                    className="flex items-center p-5 bg-white/60 border border-white/60 rounded-3xl hover:bg-white hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all group active:scale-[0.98]"
                  >
                    <div className={`${r.color} p-4 rounded-2xl text-white mr-5 shadow-lg shadow-slate-200/50 group-hover:scale-110 transition-transform`}>
                      <r.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xl font-extrabold text-slate-700 tracking-tight">{r.label} Access</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="animate-in slide-in-from-right-8 duration-500">
              <button 
                type="button"
                onClick={() => setSelectedRole(null)}
                className="text-indigo-600 font-black mb-8 hover:underline flex items-center text-xs uppercase tracking-widest bg-indigo-50 px-4 py-2 rounded-xl"
              >
                ← Back to roles
              </button>
              
              <h2 className="text-4xl font-black text-slate-800 mb-2 tracking-tight">{selectedRole} Login</h2>
              <p className="text-slate-500 font-medium mb-12 text-lg">Provide your full credentials to access your dashboard.</p>

              <div className="space-y-6">
                <div className="relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2 block">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your registered name"
                    className="w-full px-6 py-4 rounded-2xl bg-white/80 border border-white/40 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-300 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300 shadow-inner"
                  />
                </div>
                <div className="relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2 block">Institutional ID</label>
                  <input 
                    type="text" 
                    required 
                    value={id}
                    onChange={(e) => setId(e.target.value.toUpperCase())}
                    placeholder="e.g. STU001, TEA001"
                    className="w-full px-6 py-4 rounded-2xl bg-white/80 border border-white/40 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-300 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300 shadow-inner"
                  />
                </div>
                <div className="relative">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 mb-2 block">Mobile Number</label>
                  <input 
                    type="tel" 
                    required 
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 00000 00000"
                    className="w-full px-6 py-4 rounded-2xl bg-white/80 border border-white/40 focus:ring-4 focus:ring-indigo-100 focus:border-indigo-300 outline-none transition-all font-bold text-slate-700 placeholder:text-slate-300 shadow-inner"
                  />
                </div>
                
                <div className="flex items-center ml-1">
                  <input type="checkbox" id="remember" className="w-5 h-5 text-indigo-600 border-slate-300 rounded-lg focus:ring-indigo-500 transition-all cursor-pointer" />
                  <label htmlFor="remember" className="ml-3 text-sm font-bold text-slate-500 cursor-pointer">Stay authenticated</label>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-indigo-600 text-white font-black py-6 rounded-[2rem] text-sm uppercase tracking-[0.3em] hover:bg-indigo-700 shadow-2xl shadow-indigo-600/30 transition-all active:scale-95 mt-4"
                >
                  Verify Identity
                </button>
              </div>

              <div className="mt-12 text-center">
                <p className="text-slate-400 font-bold text-sm tracking-tight">
                  Security issues? <a href="#" className="text-indigo-600 hover:underline">Support Center</a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
