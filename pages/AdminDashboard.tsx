
import React from 'react';
import { Users, FileCheck, Landmark, BarChart3, Clock, Check, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard: React.FC = () => {
  const districtData = [
    { name: 'Chennai', count: 420 },
    { name: 'CBE', count: 380 },
    { name: 'Madurai', count: 210 },
    { name: 'Erode', count: 150 },
    { name: 'Trichy', count: 140 },
    { name: 'Salem', count: 120 },
  ];

  const statusData = [
    { name: 'Active', value: 1200, color: '#2563eb' },
    { name: 'Pending', value: 85, color: '#eab308' },
    { name: 'Expired', value: 135, color: '#ef4444' },
  ];

  const pendingApprovals = [
    { id: '101', name: 'Thanjavur Scale Works', type: 'Service', date: '2h ago' },
    { id: '102', name: 'Delta Weighing Systems', type: 'Manuf.', date: '5h ago' },
    { id: '103', name: 'Nagar Scale Dealer', type: 'Dealer', date: 'Yesterday' },
  ];

  return (
    <div className="p-6 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Control Center</h1>
          <p className="text-slate-500">Association-wide management and analytics</p>
        </div>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold shadow-lg shadow-blue-200">
          Global Announcement
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-6">
          {/* Main Charts Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-6 flex items-center">
                <BarChart3 size={18} className="mr-2 text-blue-600" /> Member Distribution (District)
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={districtData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8'}} />
                    <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                    <Bar dataKey="count" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-6 flex items-center">
                <Clock size={18} className="mr-2 text-blue-600" /> Membership Health
              </h3>
              <div className="h-64 flex flex-col items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex space-x-4 mt-4">
                  {statusData.map(s => (
                    <div key={s.name} className="flex items-center space-x-1.5">
                      <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: s.color}}></div>
                      <span className="text-[10px] font-bold text-slate-500 uppercase">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Member List Table / Recent Actions */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Recent Member Enrollments</h3>
              <button className="text-sm font-bold text-blue-600">View All Members</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Business Name</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">District</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-sm text-slate-800">Industry Scale {i}</td>
                      <td className="px-6 py-4 text-xs text-slate-500">Manufacturer</td>
                      <td className="px-6 py-4 text-xs text-slate-500">Coimbatore</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded">Active</span>
                      </td>
                      <td className="px-6 py-4 text-blue-600 text-xs font-bold cursor-pointer hover:underline">Manage</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Actions */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6 flex items-center">
              <FileCheck size={18} className="mr-2 text-blue-600" /> Pending Approvals
            </h3>
            <div className="space-y-4">
              {pendingApprovals.map(p => (
                <div key={p.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-bold text-sm text-slate-800">{p.name}</p>
                    <span className="text-[10px] text-slate-400 font-bold">{p.date}</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-4">{p.type} • New Application</p>
                  <div className="flex space-x-2">
                    <button className="flex-1 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-lg flex items-center justify-center hover:bg-blue-700">
                      <Check size={12} className="mr-1" /> Approve
                    </button>
                    <button className="py-1.5 px-3 bg-red-50 text-red-500 rounded-lg hover:bg-red-100">
                      <X size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 border border-slate-200 text-slate-500 text-xs font-bold rounded-xl hover:bg-slate-50 transition-colors">
              View Approval Workflow
            </button>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl text-white">
            <div className="flex items-center space-x-2 mb-4">
              <Landmark size={18} className="text-blue-400" />
              <h4 className="font-bold">Total Revenue</h4>
            </div>
            <h2 className="text-3xl font-black mb-1">₹ 24,12,000</h2>
            <p className="text-xs text-slate-400 font-medium mb-6">+8% from last month</p>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Membership Fees</span>
                <span>₹ 18.2L</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Exhibition Revenue</span>
                <span>₹ 5.9L</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
                <div className="w-3/4 h-full bg-blue-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
