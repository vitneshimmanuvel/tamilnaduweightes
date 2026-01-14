
import React from 'react';
import { 
  CreditCard, 
  Calendar, 
  AlertCircle, 
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';
import { MembershipStatus } from '../types';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Total Members', value: '1,420', change: '+12%', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Upcoming Events', value: '3', change: 'Next: 15 July', icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Compliance Status', value: 'Verified', change: 'Expires in 45 days', icon: Award, color: 'text-green-600', bg: 'bg-green-100' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, Precision Systems</h1>
          <p className="text-slate-500">Member since August 2021 | ID: TNWSA-2021-0842</p>
        </div>
        <div className="flex space-x-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
            Download Invoice
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
            Renew Membership
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="flex items-baseline space-x-2">
              <h2 className="text-3xl font-bold text-slate-900">{stat.value}</h2>
              <span className="text-sm font-medium text-green-600">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Digital ID Card */}
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <div className="w-32 h-32 border-8 border-white rounded-full"></div>
            </div>
            
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-lg font-bold">DIGITAL MEMBER CARD</h3>
                <p className="text-xs text-blue-200 uppercase tracking-widest">TAMIL NADU WEIGHING ASSOC.</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                <CreditCard size={24} />
              </div>
            </div>

            <div className="mb-8">
              <p className="text-xs text-blue-300 uppercase">Organization</p>
              <p className="text-xl font-bold">Precision Systems Pvt Ltd</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] text-blue-300 uppercase">Member ID</p>
                <p className="text-sm font-mono font-bold tracking-wider">TNWSA-2021-0842</p>
              </div>
              <div>
                <p className="text-[10px] text-blue-300 uppercase">District</p>
                <p className="text-sm font-bold">Coimbatore</p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-green-400 uppercase">Active Member</span>
              </div>
              <div className="bg-white p-2 rounded-lg">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=TNWSA-2021-0842" alt="QR Code" className="w-10 h-10" />
              </div>
            </div>
          </div>
          
          <div className="mt-4 bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center text-yellow-600">
                <AlertCircle size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Renewal Due</p>
                <p className="text-xs text-slate-500">Expiring in 45 days</p>
              </div>
            </div>
            <button className="text-blue-600 hover:text-blue-700 font-bold text-sm flex items-center">
              Pay Now <ArrowRight size={14} className="ml-1" />
            </button>
          </div>
        </div>

        {/* Announcements & Events */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Latest Announcements</h3>
              <button className="text-xs font-bold text-blue-600 hover:underline">View All</button>
            </div>
            <div className="divide-y divide-slate-100">
              {[
                { title: 'New GST rules for Calibration Services', date: '2 hours ago', priority: true },
                { title: 'Chennai Exhibition Postponed to August', date: 'Yesterday', priority: false },
                { title: 'District Meetup: Coimbatore Chapter', date: '3 days ago', priority: false },
              ].map((item, idx) => (
                <div key={idx} className="px-6 py-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                  <div className="flex items-center space-x-3">
                    {item.priority && <div className="w-2 h-2 bg-red-500 rounded-full"></div>}
                    <div>
                      <p className={`text-sm font-medium ${item.priority ? 'text-slate-900' : 'text-slate-600'}`}>{item.title}</p>
                      <p className="text-xs text-slate-400">{item.date}</p>
                    </div>
                  </div>
                  <ArrowRight size={16} className="text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">Industry News</h3>
            </div>
            <div className="p-6">
              <div className="relative rounded-xl overflow-hidden aspect-video group cursor-pointer">
                <img src="https://picsum.photos/seed/weighing/800/450" alt="News" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                  <span className="bg-blue-600 text-white text-[10px] font-bold uppercase px-2 py-1 rounded w-max mb-2">Govt Update</span>
                  <h4 className="text-white font-bold text-lg leading-tight">Digital Metrology: Tamil Nadu to adopt new central guidelines for smart weighing devices.</h4>
                  <p className="text-slate-300 text-xs mt-2">Read the full breakdown of how this affects local manufacturers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
