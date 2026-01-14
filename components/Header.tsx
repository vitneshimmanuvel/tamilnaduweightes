
import React from 'react';
import { Bell, Search, Menu } from 'lucide-react';
import { UserRole } from '../types';

interface HeaderProps {
  user: { role: UserRole; name: string };
}

const Header: React.FC<HeaderProps> = ({ user }) => {
  return (
    <header className="bg-white border-b border-slate-200 px-6 py-3 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-4">
          <button className="md:hidden text-slate-600">
            <Menu size={24} />
          </button>
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search members, events..." 
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-full w-64 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-full relative">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="flex items-center space-x-3 border-l border-slate-200 pl-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user.role.toLowerCase().replace('_', ' ')}</p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm">
              {user.name.charAt(0)}
            </div>
          </div>
        </div>
      </div>

      {/* Marquee for Urgent Updates */}
      <div className="bg-blue-600 text-white py-1.5 px-4 -mx-6 overflow-hidden relative">
        <div className="animate-marquee inline-block whitespace-nowrap font-medium text-xs">
          ⚠️ IMPORTANT: Annual Compliance Audit Deadline - March 31st | 📢 New Government Notification regarding Electronic Weighing Scales (GSR 561) | 📅 State-wide Meetup on July 15th at Chennai Trade Center
        </div>
      </div>
    </header>
  );
};

export default Header;
