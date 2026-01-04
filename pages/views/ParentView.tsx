
import React, { useState, useMemo } from 'react';
import { User, Role } from '../../types';
import { MOCK_GRADES, MOCK_FEES, MOCK_NOTICES, MOCK_HOMEWORKS, MOCK_USERS } from '../../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { Wallet, Bell, Clock, ChevronRight, CheckCircle2, Star, TrendingUp, Calendar, Search, UserCircle, Award, Target, BookOpen } from 'lucide-react';

interface ParentViewProps {
  user: User;
  activeTab: string;
}

const ParentView: React.FC<ParentViewProps> = ({ user, activeTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPortfolioStudent, setSelectedPortfolioStudent] = useState<User | null>(null);

  // General chart data for the primary child
  const childGrades = MOCK_GRADES.filter(g => g.studentId === user.studentId);
  const chartData = childGrades.map(g => ({ name: g.subject, score: g.score }));
  const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#10b981'];

  // Portfolio Search logic
  const filteredStudents = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return MOCK_USERS.filter(u => 
      u.role === Role.STUDENT && 
      u.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const portfolioGrades = useMemo(() => {
    if (!selectedPortfolioStudent) return [];
    return MOCK_GRADES.filter(g => g.studentId === selectedPortfolioStudent.id);
  }, [selectedPortfolioStudent]);

  const portfolioChartData = useMemo(() => {
    return portfolioGrades.map(g => ({ name: g.term, score: g.score, subject: g.subject }));
  }, [portfolioGrades]);

  if (activeTab === 'portfolio') {
    return (
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24">
        {/* Search Section */}
        <div className="bg-white/40 backdrop-blur-3xl p-10 md:p-14 rounded-[3.5rem] border border-white/60 shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full -mr-20 -mt-20"></div>
           <div className="relative z-10 text-center max-w-2xl mx-auto">
             <h2 className="text-4xl font-black text-slate-800 tracking-tight mb-4">Portfolio Explorer</h2>
             <p className="text-slate-500 font-medium mb-10">Search and view detailed academic portfolios of any student in the institution.</p>
             
             <div className="relative group">
               <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
               <input 
                 type="text"
                 placeholder="Enter student name (e.g. SAAD, Arjun)..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full pl-16 pr-8 py-6 bg-white border-2 border-slate-100 rounded-[2rem] font-bold text-slate-700 focus:ring-8 focus:ring-indigo-50 focus:border-indigo-200 transition-all shadow-xl shadow-black/5"
               />
               
               {/* Search Results Dropdown */}
               {searchQuery && filteredStudents.length > 0 && (
                 <div className="absolute top-full left-0 right-0 mt-4 bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 p-4 z-50 animate-in zoom-in-95 duration-200">
                    {filteredStudents.map(student => (
                      <button 
                        key={student.id}
                        onClick={() => {
                          setSelectedPortfolioStudent(student);
                          setSearchQuery('');
                        }}
                        className="w-full flex items-center p-4 hover:bg-indigo-50 rounded-2xl transition-all group"
                      >
                        <img src={student.avatar} className="h-12 w-12 rounded-xl border border-slate-100 mr-4" />
                        <div className="text-left">
                          <p className="font-black text-slate-800 group-hover:text-indigo-600">{student.name}</p>
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Class {student.class} • ID: {student.id}</p>
                        </div>
                        <ChevronRight className="ml-auto h-5 w-5 text-slate-300 group-hover:text-indigo-600" />
                      </button>
                    ))}
                 </div>
               )}
             </div>
           </div>
        </div>

        {/* Portfolio View */}
        {selectedPortfolioStudent ? (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
            {/* Portfolio Header */}
            <div className="flex flex-col lg:flex-row gap-8 items-stretch">
              <div className="lg:w-1/3 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col items-center text-center">
                 <div className="relative mb-8">
                    <img src={selectedPortfolioStudent.avatar} className="h-40 w-40 rounded-[2.5rem] border-8 border-indigo-50 shadow-2xl object-cover" />
                    <div className="absolute -bottom-4 -right-4 bg-emerald-500 text-white p-3 rounded-2xl border-4 border-white shadow-lg">
                       <CheckCircle2 className="h-6 w-6" />
                    </div>
                 </div>
                 <h3 className="text-3xl font-black text-slate-800 mb-2">{selectedPortfolioStudent.name}</h3>
                 <p className="text-indigo-600 font-black text-sm uppercase tracking-[0.2em] mb-8">Verified Student • {selectedPortfolioStudent.class}</p>
                 
                 <div className="grid grid-cols-2 gap-4 w-full">
                    <div className="bg-slate-50 p-6 rounded-3xl text-center">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Global Rank</p>
                       <p className="text-2xl font-black text-slate-800">#12</p>
                    </div>
                    <div className="bg-slate-50 p-6 rounded-3xl text-center">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Attendance</p>
                       <p className="text-2xl font-black text-slate-800">98%</p>
                    </div>
                 </div>
              </div>

              <div className="lg:w-2/3 bg-indigo-600 p-10 md:p-14 rounded-[3.5rem] text-white shadow-2xl shadow-indigo-600/20 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[120px] rounded-full -mr-20 -mt-20"></div>
                <div className="relative z-10">
                  <div className="flex items-center space-x-3 mb-6">
                    <TrendingUp className="h-6 w-6 text-indigo-300" />
                    <span className="text-xs font-black uppercase tracking-[0.3em]">Performance Insights</span>
                  </div>
                  <h4 className="text-4xl font-black tracking-tight mb-4">Academic Master Portfolio</h4>
                  <p className="text-indigo-100 font-medium max-w-lg leading-relaxed mb-8">
                    Analyzing growth trends for {selectedPortfolioStudent.name}. Demonstrating high proficiency in Mathematics and Science with consistent term-over-term improvement.
                  </p>
                </div>
                
                <div className="relative z-10 flex flex-wrap gap-4">
                   {['Critical Thinker', 'Consistent', 'Math Pro'].map(badge => (
                     <div key={badge} className="px-6 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-[10px] font-black uppercase tracking-widest">
                       {badge}
                     </div>
                   ))}
                </div>
              </div>
            </div>

            {/* Performance Visualization */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
               <div className="lg:col-span-2 bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-xl">
                  <div className="flex items-center justify-between mb-10">
                     <h4 className="text-2xl font-black text-slate-800 tracking-tight flex items-center">
                        <Award className="h-7 w-7 mr-4 text-amber-500" />
                        Performance Trajectory
                     </h4>
                     <div className="flex space-x-3">
                        <div className="h-3 w-3 bg-indigo-600 rounded-full"></div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Avg. Score 88.5%</span>
                     </div>
                  </div>
                  <div className="h-80 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={portfolioChartData.slice(0, 5)}>
                           <defs>
                              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                 <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                 <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                              </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="name" stroke="#cbd5e1" fontSize={11} fontWeight={800} tickLine={false} axisLine={false} />
                           <YAxis stroke="#cbd5e1" fontSize={11} fontWeight={800} tickLine={false} axisLine={false} domain={[0, 100]} />
                           <Tooltip 
                              contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', padding: '15px' }}
                           />
                           <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={5} fillOpacity={1} fill="url(#colorScore)" />
                        </AreaChart>
                     </ResponsiveContainer>
                  </div>
               </div>

               <div className="space-y-10">
                  <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                     <Target className="absolute -right-8 -bottom-8 h-40 w-40 text-white/5" />
                     <h4 className="text-xl font-black mb-8 relative z-10">Top Subject Scores</h4>
                     <div className="space-y-6 relative z-10">
                        {portfolioGrades.slice(0, 3).map(g => (
                          <div key={g.id} className="space-y-2">
                             <div className="flex justify-between text-xs font-black uppercase tracking-widest">
                                <span>{g.subject}</span>
                                <span className="text-indigo-400">{g.score}%</span>
                             </div>
                             <div className="w-full bg-white/10 h-2.5 rounded-full overflow-hidden">
                                <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${g.score}%` }}></div>
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>

                  <div className="bg-indigo-50 p-10 rounded-[3rem] border border-indigo-100">
                     <h4 className="text-xl font-black text-indigo-900 mb-6 flex items-center">
                        <BookOpen className="h-6 w-6 mr-3" />
                        Subjects
                     </h4>
                     <div className="flex flex-wrap gap-3">
                        {selectedPortfolioStudent.subjects?.map(s => (
                          <span key={s} className="px-4 py-2 bg-white text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm border border-indigo-100">
                             {s}
                          </span>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          <div className="py-20 text-center space-y-6">
            <div className="h-32 w-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
               <UserCircle className="h-16 w-16 text-slate-200" />
            </div>
            <h3 className="text-2xl font-black text-slate-400 uppercase tracking-widest">Search for a student portfolio</h3>
            <p className="text-slate-300 font-medium">Results will be displayed here after searching</p>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <img src="https://picsum.photos/seed/arjun/200" className="h-20 w-20 rounded-[1.5rem] border-4 border-indigo-50 shadow-lg object-cover" alt="Student" />
              <div className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-1.5 rounded-xl border-4 border-white">
                <Star className="h-4 w-4 fill-current" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tight">Arjun Sharma</h1>
              <div className="flex items-center space-x-3 mt-1 text-slate-400">
                <span className="text-xs font-black uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-lg">Class 10-A</span>
                <span className="text-xs font-bold">•</span>
                <span className="text-xs font-bold">Roll No: 24</span>
              </div>
            </div>
          </div>
          <div className="flex space-x-4">
            <button className="bg-indigo-50 text-indigo-700 font-black px-6 py-4 rounded-2xl text-xs uppercase tracking-widest hover:bg-indigo-100 transition-all flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              Academic Calendar
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-xl font-extrabold text-slate-800 flex items-center">
                  <TrendingUp className="h-6 w-6 mr-3 text-indigo-600" />
                  Performance Report
                </h3>
                <select className="bg-slate-50 border-none rounded-xl text-xs font-black uppercase tracking-widest px-4 py-2 text-slate-500 outline-none ring-2 ring-transparent focus:ring-indigo-100 transition-all">
                  <option>Quarter 2 (Current)</option>
                  <option>Quarter 1</option>
                </select>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" stroke="#cbd5e1" fontSize={11} fontWeight={800} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#cbd5e1" fontSize={11} fontWeight={800} tickLine={false} axisLine={false} domain={[0, 100]} />
                    <Tooltip 
                      cursor={{ fill: '#f8fafc' }}
                      contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.05)', padding: '12px' }}
                    />
                    <Bar dataKey="score" radius={[12, 12, 4, 4]} barSize={40}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-extrabold text-slate-800">Learning Activity</h3>
                <button className="text-indigo-600 text-xs font-black uppercase tracking-widest hover:underline">Download Log</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {MOCK_HOMEWORKS.map(hw => (
                  <div key={hw.id} className="p-5 rounded-3xl border border-slate-50 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 transition-all group">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center border border-slate-100 shadow-sm">
                        <Clock className="h-5 w-5 text-indigo-500" />
                      </div>
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                        hw.status === 'SUBMITTED' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                      }`}>
                        {hw.status}
                      </span>
                    </div>
                    <p className="font-extrabold text-slate-800 text-sm leading-tight group-hover:text-indigo-600 transition-colors">{hw.title}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-2">{hw.subject} • Due {hw.dueDate}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-500/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[50px] rounded-full -mr-10 -mt-10"></div>
              <h3 className="text-xl font-extrabold mb-8 flex items-center relative z-10">
                <Wallet className="h-6 w-6 mr-3 text-indigo-400" />
                Wallet & Fees
              </h3>
              <div className="space-y-1 mb-8 relative z-10">
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">Next Payment Due</p>
                <div className="flex items-baseline space-x-2">
                  <p className="text-5xl font-black tracking-tight">₹2,000</p>
                  <span className="text-rose-400 text-xs font-bold">Late in 12 days</span>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-3xl mb-8 relative z-10">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-bold uppercase tracking-widest italic">Exam Fee (Jan)</span>
                  <span className="font-black">₹2,000</span>
                </div>
              </div>
              <button className="w-full bg-indigo-600 py-5 rounded-3xl font-black uppercase tracking-widest text-sm hover:bg-indigo-500 shadow-lg shadow-indigo-600/20 active:scale-95 transition-all">Quick Pay</button>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative group overflow-hidden">
               <div className="absolute -right-4 -top-4 h-24 w-24 bg-indigo-50 rounded-full blur-[40px] opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
              <h3 className="text-xl font-extrabold mb-6 flex items-center relative z-10">
                <Bell className="h-6 w-6 mr-3 text-indigo-600" />
                Latest Alerts
              </h3>
              <div className="space-y-6 relative z-10">
                {MOCK_NOTICES.map(notice => (
                  <div key={notice.id} className="relative pl-6 pb-6 border-l-2 border-slate-50 last:border-0 last:pb-0 group/item">
                    <div className="absolute -left-[9px] top-0 h-4 w-4 bg-white border-2 border-indigo-500 rounded-full group-hover/item:scale-125 transition-transform"></div>
                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">{notice.date}</p>
                    <p className="text-sm font-extrabold text-slate-800 leading-snug group-hover/item:text-indigo-600 transition-colors">{notice.title}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{notice.content}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-4 border-2 border-indigo-50 text-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-50 transition-all">View Notice Board</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="p-20 text-center font-black uppercase tracking-widest text-slate-200">Processing Module...</div>;
};

export default ParentView;
