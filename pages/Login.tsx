
import React, { useState } from 'react';
import { UserRole } from '../types';
import { Shield, User, Globe, Activity } from 'lucide-react';

interface LoginProps {
  onLogin: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState<UserRole | null>(null);

  const handleRoleSelect = (role: UserRole) => {
    setLoading(role);
    setTimeout(() => {
      onLogin(role);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-md w-full z-10">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-3xl shadow-xl shadow-blue-900/40 mb-4">W</div>
          <h1 className="text-3xl font-bold text-white mb-2">TNWSA Portal</h1>
          <p className="text-slate-400">Tamil Nadu Weighing Scale Association</p>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl shadow-2xl">
          <h2 className="text-lg font-semibold text-white mb-6 text-center">Select your access role</h2>
          
          <div className="space-y-4">
            {[
              { role: UserRole.SUPER_ADMIN, label: 'Super Admin', icon: Shield, desc: 'Manage association and users', color: 'bg-red-500' },
              { role: UserRole.MEMBER, label: 'Association Member', icon: User, desc: 'Access directory and profile', color: 'bg-blue-500' },
              { role: UserRole.DISTRICT_COORDINATOR, label: 'District Coordinator', icon: Globe, desc: 'Manage regional activities', color: 'bg-purple-500' },
              { role: UserRole.PUBLIC, label: 'Public Visitor', icon: Activity, desc: 'View public announcements', color: 'bg-slate-500' }
            ].map((item) => (
              <button
                key={item.role}
                onClick={() => handleRoleSelect(item.role)}
                disabled={!!loading}
                className={`w-full group relative flex items-center p-4 rounded-2xl border border-slate-700 hover:border-blue-500 bg-slate-800/80 hover:bg-slate-700/80 transition-all ${loading === item.role ? 'ring-2 ring-blue-500' : ''}`}
              >
                <div className={`p-3 rounded-xl ${item.color} text-white shadow-lg transition-transform group-hover:scale-110`}>
                  <item.icon size={20} />
                </div>
                <div className="ml-4 text-left flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-bold text-white">{item.label}</p>
                    {loading === item.role && (
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white"></div>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <p className="text-center text-slate-500 text-xs mt-8">
            Secure enterprise access. Part of the Digital India Metrology initiative.
          </p>
        </div>

        <div className="mt-8 flex justify-center space-x-6 text-slate-500 text-sm">
          <button className="hover:text-blue-400 transition-colors">Help Center</button>
          <button className="hover:text-blue-400 transition-colors">Compliance Guide</button>
          <button className="hover:text-blue-400 transition-colors">Contact Admin</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
