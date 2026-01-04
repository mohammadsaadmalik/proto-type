
import React from 'react';
import { User } from '../../types';
import { CreditCard, Bell, FileText, Download, CheckCircle, AlertCircle } from 'lucide-react';

interface OfficeViewProps {
  user: User;
  activeTab: string;
}

const OfficeView: React.FC<OfficeViewProps> = ({ user, activeTab }) => {
  if (activeTab === 'dashboard') {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Admin & Fees</h1>
            <p className="text-slate-500">Manage finances, notifications, and official documents.</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white text-slate-700 border border-slate-200 px-6 py-3 rounded-xl font-bold flex items-center hover:bg-slate-50 transition-all">
              <Download className="h-5 w-5 mr-2" />
              Export Reports
            </button>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-bold flex items-center shadow-lg hover:bg-indigo-700 transition-all">
              <Bell className="h-5 w-5 mr-2" />
              Blast Notice
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-800">Recent Fee Collections</h3>
              <div className="flex items-center space-x-2 text-sm text-slate-500 font-medium">
                <span className="flex items-center"><div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div> Paid</span>
                <span className="flex items-center"><div className="w-2 h-2 bg-amber-500 rounded-full mr-1"></div> Partial</span>
              </div>
            </div>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-indigo-50 transition-colors group">
                  <div className="flex items-center space-x-4">
                    <div className="h-12 w-12 bg-white rounded-xl flex items-center justify-center text-indigo-600 shadow-sm group-hover:bg-indigo-600 group-hover:text-white transition-all">
                      <CreditCard className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">Arjun Sharma</p>
                      <p className="text-xs text-slate-500">ID: STU00{i} • Quarterly Fee</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-800">₹ 5,000</p>
                    <p className="text-xs text-green-600 font-bold">Successful</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl">
              <h3 className="text-lg font-bold mb-6">Quick Stats</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-indigo-200 text-sm mb-1">Fees Collected (Dec)</p>
                  <p className="text-3xl font-bold">₹ 12.4L</p>
                  <div className="mt-2 w-full bg-indigo-400 h-2 rounded-full overflow-hidden">
                    <div className="bg-white h-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <p className="text-indigo-200 text-sm mb-1">Payment Requests</p>
                  <p className="text-3xl font-bold">142</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-indigo-600" />
                Upload Center
              </h3>
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:border-indigo-300 transition-all cursor-pointer">
                <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Download className="h-6 w-6 text-slate-400 rotate-180" />
                </div>
                <p className="text-sm font-bold text-slate-800 mb-1">Drop circulars here</p>
                <p className="text-xs text-slate-400">PDF, JPG up to 10MB</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <div className="p-8 text-center">Office Module "{activeTab}" under development.</div>;
};

export default OfficeView;
