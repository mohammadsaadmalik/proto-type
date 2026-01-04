
import React from 'react';
import { User } from '../../types';
import { ShieldCheck, TrendingUp, Users, BookOpen, AlertCircle, BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface PrincipalViewProps {
  user: User;
  activeTab: string;
}

const PrincipalView: React.FC<PrincipalViewProps> = ({ user, activeTab }) => {
  const data = [
    { name: 'Present', value: 850 },
    { name: 'Absent', value: 120 },
    { name: 'On Leave', value: 30 },
  ];
  const COLORS = ['#4f46e5', '#f43f5e', '#f59e0b'];

  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-8">
        <div className="flex items-center space-x-4">
          <div className="bg-rose-100 p-3 rounded-2xl">
            <ShieldCheck className="h-8 w-8 text-rose-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Institutional Supervision</h1>
            <p className="text-slate-500">Principal's Control Panel • Academic Session 2023-24</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Students', value: '1,000', icon: Users, color: 'text-blue-600' },
            { label: 'Total Staff', value: '75', icon: ShieldCheck, color: 'text-indigo-600' },
            { label: 'Revenue (Q4)', value: '₹ 45L', icon: TrendingUp, color: 'text-green-600' },
            { label: 'Compliance', value: '98%', icon: AlertCircle, color: 'text-amber-600' },
          ].map(stat => (
            <div key={stat.label} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded">+2.4%</span>
              </div>
              <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-800">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <BarChart3 className="h-6 w-6 mr-2 text-indigo-500" />
              Daily Attendance Overview
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              {data.map((d, i) => (
                <div key={d.name} className="flex items-center text-sm">
                  <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[i] }}></div>
                  <span className="text-slate-500 font-medium">{d.name}: {d.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
              <BookOpen className="h-6 w-6 mr-2 text-indigo-500" />
              Recent Academic Overrides
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="p-4 rounded-2xl bg-slate-50 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold">VK</div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">Grade Adjusted for STU00{i}</p>
                      <p className="text-xs text-slate-500">Modified by Dr. Gupta • 2 hours ago</p>
                    </div>
                  </div>
                  <button className="text-xs font-bold text-indigo-600 hover:underline">Revert</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="p-8 text-center">Super Admin portal active. Dashboard module shown.</div>;
};

export default PrincipalView;
