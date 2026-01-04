
import React, { useState, useEffect } from 'react';
import { User, Homework, GradeRecord } from '../../types';
import { MOCK_HOMEWORKS, MOCK_GRADES } from '../../constants';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  Book, BrainCircuit, Search, ChevronRight, Clock, 
  Send, Camera, Mic, Info, Sparkles, Trophy, Calendar
} from 'lucide-react';
import { askDoubt, searchScholarships } from '../../services/geminiService';

interface StudentViewProps {
  user: User;
  activeTab: string;
}

const StudentView: React.FC<StudentViewProps> = ({ user, activeTab }) => {
  const [doubtText, setDoubtText] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [scholarships, setScholarships] = useState<any[]>([]);

  const studentGrades = MOCK_GRADES.filter(g => g.studentId === user.id);
  const mathGrades = studentGrades.filter(g => g.subject === 'Mathematics').map(g => ({ name: g.term, score: g.score }));

  const handleAskDoubt = async () => {
    if (!doubtText) return;
    setIsAiLoading(true);
    setAiResponse('');
    try {
      const resp = await askDoubt(doubtText);
      setAiResponse(resp);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSearchScholarships = async () => {
    setIsAiLoading(true);
    try {
      const profile = `Class ${user.class}, subjects: ${user.subjects?.join(', ')}`;
      const results = await searchScholarships(profile);
      setScholarships(results);
    } finally {
      setIsAiLoading(false);
    }
  };

  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        <div className="relative overflow-hidden bg-white/10 backdrop-blur-3xl rounded-[3rem] p-10 md:p-14 text-white shadow-2xl border border-white/20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 blur-[120px] rounded-full -mr-20 -mt-20"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-4">
              <span className="inline-flex items-center px-4 py-1.5 bg-indigo-600 rounded-full text-[10px] font-black text-white uppercase tracking-[0.3em] shadow-lg shadow-indigo-600/20">
                Live Academic Hub
              </span>
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-none">Hello, {user.name.split(' ')[0]}!</h1>
              <p className="text-white/80 text-xl font-medium max-w-lg leading-relaxed">Your progress is exceptional. You're in the top 5% of your class this month!</p>
            </div>
            <div className="bg-white/10 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-white/10 flex items-center space-x-6 shadow-2xl">
              <div className="h-20 w-20 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-[2rem] flex items-center justify-center shadow-xl shadow-orange-500/20">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              <div>
                <p className="text-white font-black text-4xl tracking-tighter leading-none">88%</p>
                <p className="text-white/60 text-xs font-black mt-2 uppercase tracking-widest italic">Current Rank</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[
                { label: 'Attendance', value: '94%', color: 'text-indigo-600', bg: 'bg-white/90', icon: Calendar },
                { label: 'Pending HW', value: '02', color: 'text-rose-600', bg: 'bg-white/90', icon: Clock },
                { label: 'Upcoming', value: '03', color: 'text-amber-600', bg: 'bg-white/90', icon: Info }
              ].map(stat => (
                <div key={stat.label} className={`${stat.bg} p-10 rounded-[2.5rem] border border-white relative overflow-hidden group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-default shadow-xl shadow-black/5`}>
                  <stat.icon className={`absolute -right-4 -bottom-4 h-24 w-24 opacity-5 transition-transform group-hover:scale-125`} />
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mb-4">{stat.label}</p>
                  <p className={`text-5xl font-black tracking-tighter ${stat.color}`}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-white/90 p-10 rounded-[3rem] border border-white shadow-2xl shadow-black/5 relative group overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] -mr-20 -mt-20 group-hover:scale-110 transition-transform duration-700"></div>
              <div className="flex items-center justify-between mb-10 relative z-10">
                <div>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight">Growth Analytics</h3>
                  <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Mathematics Statistics</p>
                </div>
                <div className="flex space-x-2">
                  <div className="px-5 py-2 bg-emerald-100 rounded-2xl text-emerald-700 text-[10px] font-black uppercase tracking-widest border border-emerald-200">Consistency: High</div>
                </div>
              </div>
              <div className="h-80 w-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mathGrades}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontWeight={900} tickLine={false} axisLine={false} dy={15} />
                    <YAxis stroke="#94a3b8" fontSize={11} fontWeight={900} tickLine={false} axisLine={false} dx={-15} domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '28px', border: 'none', boxShadow: '0 30px 60px -12px rgba(0,0,0,0.15)', padding: '20px' }} 
                      itemStyle={{ fontWeight: 900, color: '#4f46e5', textTransform: 'uppercase', fontSize: '10px' }}
                    />
                    <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={6} fillOpacity={1} fill="url(#colorScore)" animationDuration={1500} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="bg-white/90 p-10 rounded-[3rem] border border-white shadow-2xl shadow-black/5 backdrop-blur-md">
              <h3 className="text-2xl font-black text-slate-800 mb-8 flex items-center justify-between">
                To-Do List
                <span className="h-2 w-2 bg-indigo-500 rounded-full animate-ping"></span>
              </h3>
              <div className="space-y-5">
                {MOCK_HOMEWORKS.map(hw => (
                  <div key={hw.id} className="p-6 rounded-[2rem] bg-white border border-slate-100 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 group cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[9px] font-black px-3 py-1 bg-indigo-50 text-indigo-600 rounded-xl uppercase tracking-widest">{hw.subject}</span>
                      <div className="bg-slate-50 p-2 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                    <p className="font-black text-slate-800 text-base leading-tight group-hover:text-indigo-900 mb-4">{hw.title}</p>
                    <div className="flex items-center text-slate-400 space-x-3 bg-slate-50 px-4 py-2 rounded-xl">
                      <Clock className="h-3 w-3" />
                      <p className="text-[10px] font-black uppercase tracking-widest">Expires: {hw.dueDate}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 text-center text-[10px] font-black text-indigo-600 uppercase tracking-[0.3em] py-5 bg-indigo-50 rounded-[1.5rem] hover:bg-indigo-100 transition-all active:scale-95 shadow-sm">View Schedule</button>
            </div>

            <div className="group relative bg-gradient-to-br from-slate-900 to-indigo-950 p-10 rounded-[3rem] text-white shadow-2xl shadow-black/20 overflow-hidden cursor-pointer transform hover:scale-[1.02] transition-all duration-500">
              <Sparkles className="absolute -right-8 -top-8 h-48 w-48 text-white/5 group-hover:rotate-12 transition-transform duration-1000" />
              <div className="relative z-10">
                <div className="h-16 w-16 bg-white/10 backdrop-blur-xl rounded-[1.5rem] flex items-center justify-center mb-8 border border-white/20 shadow-xl">
                  <BrainCircuit className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-3xl font-black mb-4 tracking-tighter">AI Assistant</h3>
                <p className="text-indigo-100/60 text-base font-medium leading-relaxed mb-8">Ready to tackle your toughest doubts using advanced Gemini models.</p>
                <div className="bg-indigo-600 text-white font-black py-5 rounded-[1.5rem] flex items-center justify-center space-x-3 shadow-2xl shadow-indigo-600/40 group-hover:bg-indigo-500 transition-all border border-indigo-400/50">
                  <span className="uppercase tracking-[0.2em] text-xs">Start Session</span>
                  <ChevronRight className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="p-20 text-center font-black uppercase tracking-[0.4em] text-white">In Progress...</div>;
};

export default StudentView;
