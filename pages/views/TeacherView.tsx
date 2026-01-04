
import React, { useState } from 'react';
import { User, Homework } from '../../types';
import { MOCK_HOMEWORKS } from '../../constants';
import { 
  Plus, Users, BookOpen, Search, Filter, Edit2, 
  CheckCircle, ArrowUpRight, GraduationCap, 
  ChevronRight, ArrowLeft, Send, Calendar, Clock
} from 'lucide-react';

interface TeacherViewProps {
  user: User;
  activeTab: string;
}

const TeacherView: React.FC<TeacherViewProps> = ({ user, activeTab }) => {
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [isAssigning, setIsAssigning] = useState(false);
  const [newHw, setNewHw] = useState({ title: '', description: '', dueDate: '' });

  const availableClasses = [
    { id: '10A', name: 'Class 10-A', studentCount: 42, subject: 'Mathematics' },
    { id: '10B', name: 'Class 10-B', studentCount: 38, subject: 'Mathematics' },
    { id: '9C', name: 'Class 9-C', studentCount: 45, subject: 'Physics' },
  ];

  const classHomeworks = MOCK_HOMEWORKS.filter(hw => 
    selectedClass && (hw.subject === availableClasses.find(c => c.id === selectedClass)?.subject)
  );

  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Homework "${newHw.title}" assigned successfully to ${selectedClass}!`);
    setIsAssigning(false);
    setNewHw({ title: '', description: '', dueDate: '' });
  };

  const renderClassSelection = (title: string, subtitle: string) => (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-indigo-600/20 backdrop-blur-3xl p-10 md:p-14 rounded-[3.5rem] border border-white/20 text-white relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/30 blur-[120px] rounded-full -mr-20 -mt-20"></div>
         <div className="relative z-10">
            <span className="inline-flex items-center px-4 py-1.5 bg-indigo-600 rounded-full text-[10px] font-black text-white uppercase tracking-[0.3em] mb-6 shadow-xl shadow-indigo-600/20">
              Identity Verified
            </span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-tight max-w-2xl">
              {title}
            </h1>
            <p className="text-indigo-100/70 text-xl font-medium mt-4 max-w-xl">
              {subtitle}
            </p>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {availableClasses.map((cls) => (
          <button
            key={cls.id}
            onClick={() => setSelectedClass(cls.id)}
            className="group relative bg-white/80 backdrop-blur-md p-10 rounded-[3rem] border border-white text-left shadow-2xl shadow-black/5 hover:shadow-indigo-500/10 hover:border-indigo-200 transition-all duration-500 transform hover:-translate-y-2 active:scale-95 overflow-hidden"
          >
            <div className="absolute -right-6 -bottom-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <GraduationCap className="h-48 w-48 text-indigo-600" />
            </div>
            
            <div className="h-16 w-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-500 shadow-inner">
              <GraduationCap className="h-8 w-8" />
            </div>
            
            <h3 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">{cls.name}</h3>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-8">{cls.subject}</p>
            
            <div className="flex items-center justify-between pt-8 border-t border-slate-100">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-indigo-600" />
                <span className="text-sm font-black text-slate-600">{cls.studentCount} Students</span>
              </div>
              <div className="bg-slate-50 p-3 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <ChevronRight className="h-5 w-5" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  if (activeTab === 'dashboard') {
    if (!selectedClass) {
      return renderClassSelection(`Welcome back, ${user.name.split(' ')[0]}!`, "Please select your assigned class to manage homework, evaluations, and performance analytics.");
    }

    return (
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-white/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/40 shadow-xl">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setSelectedClass(null)}
              className="p-4 bg-white/60 hover:bg-white rounded-2xl border border-white/60 text-slate-400 hover:text-indigo-600 transition-all shadow-sm active:scale-90"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-4xl font-black text-slate-800 tracking-tight">Management Hub</h1>
                <span className="px-4 py-1 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-600/20">
                  {availableClasses.find(c => c.id === selectedClass)?.name}
                </span>
              </div>
              <p className="text-slate-500 font-medium">Hello, {user.name}. Currently managing {availableClasses.find(c => c.id === selectedClass)?.subject} students.</p>
            </div>
          </div>
          <button 
            onClick={() => setIsAssigning(true)}
            className="bg-indigo-600 text-white px-8 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] flex items-center shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all active:scale-95"
          >
            <Plus className="h-5 w-5 mr-3" />
            Assign Homework
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Enrolled in ' + selectedClass, value: availableClasses.find(c => c.id === selectedClass)?.studentCount.toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50/50' },
            { label: 'Active Drafts', value: '04', icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50/50' },
            { label: 'Submissions to Grade', value: '12', icon: Edit2, color: 'text-rose-600', bg: 'bg-rose-50/50' },
            { label: 'Average Mastery', value: 'A-', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50/50' },
          ].map(stat => (
            <div key={stat.label} className={`${stat.bg} p-8 rounded-[2.5rem] border border-white group hover:bg-white hover:shadow-2xl hover:shadow-black/5 transition-all duration-500`}>
              <div className="flex items-center justify-between mb-6">
                <div className={`p-4 rounded-2xl bg-white shadow-md border border-slate-50`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-300 group-hover:text-slate-600" />
              </div>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
              <p className={`text-4xl font-black ${stat.color}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Evaluation Table */}
        <div className="bg-white/80 backdrop-blur-3xl rounded-[3.5rem] border border-white shadow-2xl shadow-black/5 overflow-hidden">
          <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Academic Performance Roster</h3>
              <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-[0.2em]">Live Data Sync for Section {selectedClass}</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <Search className="h-4 w-4 absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  className="pl-14 pr-8 py-5 bg-slate-50 border-none rounded-[1.5rem] text-sm font-bold focus:ring-4 focus:ring-indigo-50 w-full md:w-80 transition-all shadow-inner" 
                />
              </div>
              <button className="p-5 bg-slate-50 rounded-[1.5rem] text-slate-500 hover:bg-slate-100 border border-slate-100 shadow-sm">
                <Filter className="h-6 w-6" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                    <th className="px-10 py-6">Student</th>
                    <th className="px-10 py-6">ID</th>
                    <th className="px-10 py-6 text-center">Score</th>
                    <th className="px-10 py-6">Status</th>
                    <th className="px-10 py-6 text-right">Actions</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                 {[1,2,3,4,5].map(i => (
                   <tr key={i} className="hover:bg-indigo-50/30 transition-colors group">
                     <td className="px-10 py-6">
                        <div className="flex items-center space-x-4">
                           <img src={`https://avatar.iran.liara.run/public/boy?seed=${i+10}`} className="h-12 w-12 rounded-xl border-2 border-white shadow-md" alt="" />
                           <span className="font-black text-slate-700">Student {i}</span>
                        </div>
                     </td>
                     <td className="px-10 py-6 text-sm font-bold text-slate-400">STU-10A-{i}0{i}</td>
                     <td className="px-10 py-6 text-center">
                        <span className="font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">8{i}%</span>
                     </td>
                     <td className="px-10 py-6">
                        <div className="flex items-center space-x-2">
                           <div className="h-2 w-2 bg-emerald-500 rounded-full"></div>
                           <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Active</span>
                        </div>
                     </td>
                     <td className="px-10 py-6 text-right">
                        <button className="p-3 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                           <Edit2 className="h-4 w-4" />
                        </button>
                     </td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'manage-hw') {
    if (!selectedClass) {
      return renderClassSelection("Homework Management", "Select a class to assign new tasks or track existing submissions separately.");
    }

    return (
      <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white/40 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/40 shadow-xl">
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => { setSelectedClass(null); setIsAssigning(false); }}
              className="p-4 bg-white/60 hover:bg-white rounded-2xl border border-white/60 text-slate-400 hover:text-indigo-600 transition-all shadow-sm active:scale-90"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-4xl font-black text-slate-800 tracking-tight">Assignments Hub</h1>
              <p className="text-slate-500 font-medium">Class {selectedClass} • {availableClasses.find(c => c.id === selectedClass)?.subject}</p>
            </div>
          </div>
          {!isAssigning && (
            <button 
              onClick={() => setIsAssigning(true)}
              className="bg-indigo-600 text-white px-8 py-5 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] flex items-center shadow-2xl shadow-indigo-600/30 hover:bg-indigo-700 transition-all active:scale-95"
            >
              <Plus className="h-5 w-5 mr-3" />
              Assign New Homework
            </button>
          )}
        </div>

        {isAssigning ? (
          <div className="max-w-4xl mx-auto bg-white p-10 md:p-14 rounded-[3.5rem] border border-slate-100 shadow-2xl">
            <h2 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">Create New Assignment</h2>
            <p className="text-slate-400 font-bold text-sm uppercase tracking-widest mb-10">Assigning to Section {selectedClass}</p>
            
            <form onSubmit={handleAssignSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Homework Title</label>
                  <div className="relative">
                    <BookOpen className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-indigo-500" />
                    <input 
                      required
                      type="text" 
                      value={newHw.title}
                      onChange={e => setNewHw({...newHw, title: e.target.value})}
                      placeholder="e.g. Chapter 5 Calculus Exercises"
                      className="w-full pl-16 pr-8 py-5 bg-slate-50 border-none rounded-3xl font-bold focus:ring-4 focus:ring-indigo-50 transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Submission Deadline</label>
                  <div className="relative">
                    <Calendar className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-indigo-500" />
                    <input 
                      required
                      type="date" 
                      value={newHw.dueDate}
                      onChange={e => setNewHw({...newHw, dueDate: e.target.value})}
                      className="w-full pl-16 pr-8 py-5 bg-slate-50 border-none rounded-3xl font-bold focus:ring-4 focus:ring-indigo-50 transition-all" 
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Instructions & Description</label>
                <textarea 
                  required
                  rows={4}
                  value={newHw.description}
                  onChange={e => setNewHw({...newHw, description: e.target.value})}
                  placeholder="Provide detailed instructions for the students..."
                  className="w-full p-8 bg-slate-50 border-none rounded-3xl font-bold focus:ring-4 focus:ring-indigo-50 transition-all resize-none"
                />
              </div>

              <div className="flex items-center space-x-4 pt-4">
                <button 
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white py-6 rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-600/30 hover:bg-indigo-700 flex items-center justify-center"
                >
                  <Send className="h-4 w-4 mr-3" />
                  Release Assignment
                </button>
                <button 
                  type="button"
                  onClick={() => setIsAssigning(false)}
                  className="px-10 py-6 bg-slate-50 text-slate-400 font-black text-xs uppercase tracking-widest rounded-3xl hover:bg-slate-100"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {classHomeworks.length > 0 ? classHomeworks.map(hw => (
              <div key={hw.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-50 shadow-sm hover:shadow-2xl transition-all group flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="h-14 w-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <BookOpen className="h-7 w-7" />
                    </div>
                    <span className="text-[10px] font-black px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full uppercase tracking-widest">Active</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-800 mb-3 tracking-tight">{hw.title}</h3>
                  <p className="text-slate-400 text-sm font-medium leading-relaxed mb-8 line-clamp-3">{hw.description}</p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                    <div className="flex items-center space-x-2 text-slate-500">
                      <Clock className="h-4 w-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">Due {hw.dueDate}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-indigo-600">
                      <Users className="h-4 w-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">12/42 Sent</span>
                    </div>
                  </div>
                  <button className="w-full py-4 bg-white border-2 border-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-indigo-600 hover:text-indigo-600 transition-all">
                    View Submissions
                  </button>
                </div>
              </div>
            )) : (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="h-24 w-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto">
                   <BookOpen className="h-10 w-10 text-slate-200" />
                </div>
                <p className="text-slate-400 font-black uppercase tracking-widest">No assignments released for {selectedClass} yet.</p>
                <button 
                  onClick={() => setIsAssigning(true)}
                  className="text-indigo-600 font-black text-sm hover:underline"
                >
                  Create the first one →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return <div className="p-20 text-center font-black uppercase tracking-widest text-slate-200 animate-pulse">Initializing {activeTab} Data Stream...</div>;
};

export default TeacherView;
