
import React from 'react';
import { Calendar, MapPin, Users, Video, Clock, Bookmark } from 'lucide-react';

const Events: React.FC = () => {
  const upcomingEvents = [
    { 
      id: '1', 
      title: 'State Annual General Meet 2024', 
      type: 'Meeting', 
      date: 'July 15, 2024', 
      time: '10:00 AM', 
      location: 'Chennai Trade Centre', 
      attendees: '450+',
      image: 'https://picsum.photos/seed/event1/800/400'
    },
    { 
      id: '2', 
      title: 'New Metrology Software Training', 
      type: 'Workshop', 
      date: 'July 22, 2024', 
      time: '02:00 PM', 
      location: 'Online Webinar', 
      attendees: '120+',
      image: 'https://picsum.photos/seed/event2/800/400'
    },
    { 
      id: '3', 
      title: 'Industrial Weighing Expo Coimbatore', 
      type: 'Exhibition', 
      date: 'August 05, 2024', 
      time: '09:00 AM', 
      location: 'CODISSIA Complex', 
      attendees: '1000+',
      image: 'https://picsum.photos/seed/event3/800/400'
    }
  ];

  return (
    <div className="p-6 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Events & Learning</h1>
          <p className="text-slate-500">Stay updated with association meetings and training programs</p>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button className="px-4 py-2 bg-white shadow-sm rounded-md text-sm font-bold text-blue-600">Upcoming</button>
          <button className="px-4 py-2 text-sm font-bold text-slate-500 hover:text-slate-700">Past Events</button>
        </div>
      </div>

      <div className="space-y-8">
        {upcomingEvents.map(event => (
          <div key={event.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col lg:flex-row group">
            <div className="lg:w-1/3 h-64 lg:h-auto relative overflow-hidden">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${
                  event.type === 'Meeting' ? 'bg-blue-600' : event.type === 'Exhibition' ? 'bg-orange-600' : 'bg-purple-600'
                }`}>
                  {event.type}
                </span>
              </div>
            </div>
            
            <div className="lg:w-2/3 p-8 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{event.title}</h3>
                <button className="text-slate-300 hover:text-blue-500 transition-colors">
                  <Bookmark size={24} />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Date</p>
                    <p className="text-xs font-bold text-slate-700">{event.date}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Time</p>
                    <p className="text-xs font-bold text-slate-700">{event.time}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                    <MapPin size={18} />
                  </div>
                  <div className="truncate max-w-[120px]">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Location</p>
                    <p className="text-xs font-bold text-slate-700 truncate">{event.location}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                    <Users size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Attendees</p>
                    <p className="text-xs font-bold text-slate-700">{event.attendees}</p>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between pt-6 border-t border-slate-100">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://picsum.photos/seed/${i*10}/32/32`} className="w-8 h-8 rounded-full border-2 border-white" alt="user" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">+12</div>
                </div>
                <div className="flex space-x-3">
                  {event.location.includes('Online') && (
                    <button className="px-6 py-2 border border-slate-200 text-slate-600 font-bold text-sm rounded-xl hover:bg-slate-50 transition-colors flex items-center">
                      <Video size={16} className="mr-2" /> Join Meeting
                    </button>
                  )}
                  <button className="px-8 py-2 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
                    Register Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;
