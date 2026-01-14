
import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  MapPin, 
  Phone, 
  ExternalLink, 
  ShieldCheck, 
  X, 
  Building2, 
  ChevronDown, 
  Briefcase, 
  LayoutGrid, 
  List,
  CheckCircle2,
  FilterX,
  ArrowUpDown,
  Clock,
  QrCode,
  ShieldAlert,
  Download,
  Share2,
  Mail,
  User,
  FileText,
  CalendarDays,
  Globe,
  Info,
  Lock,
  AlertTriangle,
  History
} from 'lucide-react';
import { BusinessType, MembershipStatus, UserRole } from '../types';

interface DirectoryProps {
  currentUser: { role: UserRole; name: string };
}

const TAMIL_NADU_DISTRICTS = [
  'All', 'Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 
  'Tirunelveli', 'Erode', 'Vellore', 'Thanjavur', 'Tuticorin', 
  'Dindigul', 'Tiruppur', 'Kanchipuram', 'Cuddalore'
];

const BUSINESS_TYPES = [
  'All',
  ...Object.values(BusinessType)
];

const STATUS_FILTERS = [
  { label: 'All Status', value: 'All', icon: History, color: 'text-slate-400' },
  { label: 'Active', value: 'ACTIVE', icon: CheckCircle2, color: 'text-green-500' },
  { label: 'Expiring Soon', value: 'SOON', icon: Clock, color: 'text-amber-500' },
  { label: 'Expired', value: 'EXPIRED', icon: AlertTriangle, color: 'text-red-500' },
];

type SortOption = 'name_asc' | 'name_desc' | 'expiry_asc' | 'expiry_desc';

const Directory: React.FC<DirectoryProps> = ({ currentUser }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Primary States
  const [activeDistrict, setActiveDistrict] = useState<string>('All');
  const [activeBusinessType, setActiveBusinessType] = useState<string>('All');
  const [activeStatusFilter, setActiveStatusFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('name_asc');
  
  // Modal State for Member Profile
  const [selectedMember, setSelectedMember] = useState<any | null>(null);

  // Helper for mock dates relative to now
  const getDateOffset = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  };

  // Mock Member Data with Visibility Flags and diverse expiry dates
  const members = useMemo(() => [
    { 
      id: '1', 
      membershipId: 'TNWSA-2021-0001', 
      name: 'Elite Scales Chennai', 
      owner: 'Karthik Raja',
      email: 'contact@elitescales.com',
      type: BusinessType.MANUFACTURER, 
      district: 'Chennai', 
      status: MembershipStatus.ACTIVE, 
      contact: '+91 98400 12345', 
      established: '1998', 
      expiryDate: getDateOffset(150), // Active
      logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&q=80',
      description: 'Elite Scales is a pioneer in the manufacturing of high-precision digital balances and industrial platform scales.',
      isPublicContact: true
    },
    { 
      id: '2', 
      membershipId: 'TNWSA-2022-0045', 
      name: 'Precision Weigh-Tech', 
      owner: 'Muralidharan G',
      email: 'service@precisionweigh.in',
      type: BusinessType.SERVICE_PROVIDER, 
      district: 'Coimbatore', 
      status: MembershipStatus.ACTIVE, 
      contact: '+91 94430 54321', 
      established: '2005', 
      expiryDate: getDateOffset(12), // Expiring Soon
      logoUrl: '',
      description: 'Specializing in the repair, maintenance, and AMC services for all types of weighing equipment.',
      isPublicContact: false 
    },
    { 
      id: '3', 
      membershipId: 'TNWSA-2020-0089', 
      name: 'Madurai Calibration Center', 
      owner: 'Senthil Kumar',
      email: 'lab@maduraicalib.org',
      type: BusinessType.CALIBRATION_EXPERT, 
      district: 'Madurai', 
      status: MembershipStatus.ACTIVE, 
      contact: '+91 98220 99887', 
      established: '2012', 
      expiryDate: getDateOffset(250), // Active
      logoUrl: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?w=100&h=100&fit=crop&q=80',
      description: 'NABL accredited laboratory specialized in the calibration of high-capacity bridge scales.',
      isPublicContact: true
    },
    { 
      id: '4', 
      membershipId: 'TNWSA-2023-0112', 
      name: 'Kongu Industrial Scales', 
      owner: 'Prakash Arumugam',
      email: 'sales@konguscale.com',
      type: BusinessType.DEALER, 
      district: 'Erode', 
      status: MembershipStatus.EXPIRING_SOON, 
      contact: '+91 94441 22334', 
      established: '2010', 
      expiryDate: getDateOffset(-5), // Expired
      logoUrl: '',
      description: 'Erode\'s leading dealer for top international weighing brands.',
      isPublicContact: true
    },
    { 
      id: '5', 
      membershipId: 'TNWSA-2021-0205', 
      name: 'Trichy Weighing Solutions', 
      owner: 'Anand Viswanathan',
      email: 'info@trichyweigh.com',
      type: BusinessType.MANUFACTURER, 
      district: 'Trichy', 
      status: MembershipStatus.ACTIVE, 
      contact: '+91 99887 76655', 
      established: '2015', 
      expiryDate: getDateOffset(25), // Expiring Soon
      logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop&q=80',
      description: 'Focusing on heavy-duty industrial weighing solutions for cement and power industries.',
      isPublicContact: false
    }
  ], []);

  // Hydration logic
  useEffect(() => {
    const urlDistrict = searchParams.get('district');
    const urlStatus = searchParams.get('status');
    const urlType = searchParams.get('type');
    
    if (urlDistrict && TAMIL_NADU_DISTRICTS.includes(urlDistrict)) setActiveDistrict(urlDistrict);
    if (urlStatus) setActiveStatusFilter(urlStatus);
    if (urlType) setActiveBusinessType(urlType);
  }, []);

  // Sync state to URL
  useEffect(() => {
    const newParams = new URLSearchParams(searchParams);
    if (activeDistrict !== 'All') newParams.set('district', activeDistrict); else newParams.delete('district');
    if (activeStatusFilter !== 'All') newParams.set('status', activeStatusFilter); else newParams.delete('status');
    if (activeBusinessType !== 'All') newParams.set('type', activeBusinessType); else newParams.delete('type');
    setSearchParams(newParams, { replace: true });
  }, [activeDistrict, activeBusinessType, activeStatusFilter, searchQuery, viewMode, sortBy]);

  // Filtering Logic
  const filteredMembers = useMemo(() => {
    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    return members.filter(member => {
      const expiry = new Date(member.expiryDate);
      const matchesDistrict = activeDistrict === 'All' || member.district === activeDistrict;
      const matchesType = activeBusinessType === 'All' || member.type === activeBusinessType;
      const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesStatus = true;
      if (activeStatusFilter === 'SOON') {
        matchesStatus = expiry >= now && expiry <= thirtyDaysFromNow;
      } else if (activeStatusFilter === 'EXPIRED') {
        matchesStatus = expiry < now;
      } else if (activeStatusFilter === 'ACTIVE') {
        matchesStatus = expiry > thirtyDaysFromNow;
      }

      return matchesDistrict && matchesType && matchesSearch && matchesStatus;
    }).sort((a, b) => {
      switch (sortBy) {
        case 'name_asc': return a.name.localeCompare(b.name);
        case 'name_desc': return b.name.localeCompare(a.name);
        case 'expiry_asc': return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
        case 'expiry_desc': return new Date(b.expiryDate).getTime() - new Date(a.expiryDate).getTime();
        default: return 0;
      }
    });
  }, [members, activeDistrict, activeBusinessType, activeStatusFilter, searchQuery, sortBy]);

  const clearFilters = () => {
    setActiveDistrict('All');
    setActiveBusinessType('All');
    setActiveStatusFilter('All');
    setSearchQuery('');
    setSortBy('name_asc');
  };

  const isFiltered = activeDistrict !== 'All' || activeBusinessType !== 'All' || activeStatusFilter !== 'All' || searchQuery !== '' || sortBy !== 'name_asc';

  const canSeeContact = (member: any) => {
    if (currentUser.role === UserRole.PUBLIC) return false;
    return member.isPublicContact;
  };

  const getPlaceholderStyle = (name: string) => {
    const gradients = [
      'from-blue-600 to-indigo-700',
      'from-emerald-500 to-teal-700',
      'from-purple-600 to-violet-800',
      'from-sky-500 to-blue-700',
      'from-indigo-500 to-blue-800',
      'from-cyan-500 to-blue-600'
    ];
    const index = Math.abs(name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % gradients.length;
    return gradients[index];
  };

  const getMemberStatusInfo = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(now.getDate() + 30);

    if (expiry < now) return { label: 'Expired', color: 'bg-red-50 text-red-700 border-red-200', dot: 'bg-red-500' };
    if (expiry <= thirtyDaysFromNow) return { label: 'Expiring Soon', color: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-500' };
    return { label: 'Active Member', color: 'bg-green-50 text-green-700 border-green-200', dot: 'bg-green-500' };
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <h1 className="text-2xl font-bold text-slate-900">Member Directory</h1>
            <span className="text-slate-400 font-medium">/</span>
            <span className="text-lg font-medium text-slate-500">உறுப்பினர் அடைவு</span>
          </div>
          <p className="text-slate-500 font-medium text-sm flex items-center">
            <CheckCircle2 size={14} className="mr-2 text-green-500" />
            {filteredMembers.length} verified businesses in <span className="text-blue-600 font-bold ml-1">{activeDistrict === 'All' ? 'Tamil Nadu' : activeDistrict}</span>
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {currentUser.role === UserRole.PUBLIC && (
            <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-2xl flex items-center space-x-3 text-amber-700 max-w-[240px]">
              <ShieldAlert size={16} className="shrink-0" />
              <p className="text-[10px] font-bold leading-tight uppercase">Login to view contact details.</p>
            </div>
          )}
        </div>
      </div>

      {/* Control Panel */}
      <div className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
          <div className="relative lg:col-span-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by business name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm font-medium"
            />
          </div>

          <div className="relative lg:col-span-3">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <MapPin size={18} />
            </div>
            <select
              value={activeDistrict}
              onChange={(e) => setActiveDistrict(e.target.value)}
              className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none text-sm font-semibold text-slate-700 cursor-pointer"
            >
              {TAMIL_NADU_DISTRICTS.map((d) => (
                <option key={d} value={d}>{d === 'All' ? 'All Districts' : d}</option>
              ))}
            </select>
          </div>

          <div className="relative lg:col-span-2">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
              <History size={18} />
            </div>
            <select
              value={activeStatusFilter}
              onChange={(e) => setActiveStatusFilter(e.target.value)}
              className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none text-sm font-semibold text-slate-700 cursor-pointer"
            >
              {STATUS_FILTERS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2 lg:col-span-3">
            <div className="flex items-center bg-slate-200/50 p-1 rounded-xl border border-slate-200 shadow-inner flex-1">
              <button onClick={() => setViewMode('grid')} className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center ${viewMode === 'grid' ? 'bg-white shadow-sm text-blue-600 font-bold' : 'text-slate-500'}`}>
                <LayoutGrid size={16} />
              </button>
              <button onClick={() => setViewMode('list')} className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center ${viewMode === 'list' ? 'bg-white shadow-sm text-blue-600 font-bold' : 'text-slate-500'}`}>
                <List size={16} />
              </button>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="px-3 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <option value="name_asc">A-Z</option>
              <option value="expiry_asc">Expiry ↑</option>
              <option value="expiry_desc">Expiry ↓</option>
            </select>
          </div>
        </div>

        {isFiltered && (
          <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100">
            <div className="flex gap-2">
              {activeStatusFilter !== 'All' && (
                <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-bold rounded-lg border border-blue-100 flex items-center">
                  Status: {activeStatusFilter} <X size={12} className="ml-2 cursor-pointer" onClick={() => setActiveStatusFilter('All')} />
                </span>
              )}
            </div>
            <button onClick={clearFilters} className="text-xs font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-xl transition-all ml-auto flex items-center">
              <FilterX size={14} className="mr-1.5" /> Clear All
            </button>
          </div>
        )}
      </div>

      {/* Directory Content */}
      {filteredMembers.length > 0 ? (
        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" : "space-y-4"}>
          {filteredMembers.map(member => {
            const statusInfo = getMemberStatusInfo(member.expiryDate);
            return (
              <div 
                key={member.id} 
                onClick={() => setSelectedMember(member)}
                className={`bg-white rounded-[32px] border border-slate-200 overflow-hidden hover:border-blue-500 hover:shadow-2xl transition-all group relative flex flex-col cursor-pointer ${viewMode === 'list' ? 'md:flex-row md:items-center p-4' : ''}`}
              >
                {/* Header Pattern & Logo */}
                {viewMode === 'grid' && (
                  <div className={`h-28 w-full relative overflow-hidden flex items-center justify-center bg-slate-50 border-b border-slate-100`}>
                    <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                      <svg width="100%" height="100%"><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor"/></pattern><rect width="100%" height="100%" fill="url(#grid)"/></svg>
                    </div>
                    <div className={`w-24 h-24 rounded-[32px] flex items-center justify-center border-4 border-white shadow-2xl overflow-hidden translate-y-6 group-hover:translate-y-4 transition-all duration-500 ${!member.logoUrl ? `bg-gradient-to-br ${getPlaceholderStyle(member.name)} shadow-blue-500/20` : 'bg-white shadow-slate-200/50'}`}>
                      {member.logoUrl ? (
                        <img src={member.logoUrl} alt={`${member.name} Logo`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <span className="text-4xl font-black text-white drop-shadow-sm group-hover:scale-110 transition-transform duration-500">{member.name.charAt(0)}</span>
                      )}
                    </div>
                  </div>
                )}

                {/* Vertical Status Line */}
                <div className={`absolute top-0 left-0 w-1.5 h-full ${statusInfo.dot}`}></div>

                <div className={`flex flex-1 p-6 ${viewMode === 'list' ? 'p-0 items-center space-x-6' : 'pt-12'}`}>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 text-lg group-hover:text-blue-600 transition-colors truncate mb-1">
                      {member.name}
                    </h3>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-blue-600 text-[10px] font-bold uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded flex items-center shrink-0">
                        <Briefcase size={10} className="mr-1" /> {member.type.replace('_', ' ')}
                      </span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border flex items-center shrink-0 ${statusInfo.color}`}>
                        <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${statusInfo.dot}`}></div>
                        {statusInfo.label}
                      </span>
                    </div>

                    <div className={`${viewMode === 'list' ? 'flex flex-wrap items-center gap-x-8 gap-y-2' : 'space-y-2.5 mb-6'}`}>
                      <div className="flex items-center text-slate-500 text-xs font-medium">
                        <MapPin size={14} className="mr-2 text-slate-400 shrink-0" />
                        <span className="truncate">{member.district}</span>
                      </div>
                      <div className="flex items-center text-slate-500 text-xs font-medium">
                        <Phone size={14} className="mr-2 text-slate-400 shrink-0" />
                        {canSeeContact(member) ? (
                          <span>{member.contact}</span>
                        ) : (
                          <span className="flex items-center text-slate-400 italic">
                            <Lock size={10} className="mr-1" /> Protected
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {viewMode === 'list' && (
                     <div className={`shrink-0 w-16 h-16 rounded-[24px] flex items-center justify-center border-2 border-white shadow-md overflow-hidden ${!member.logoUrl ? `bg-gradient-to-br ${getPlaceholderStyle(member.name)}` : 'bg-slate-50'}`}>
                      {member.logoUrl ? (
                        <img src={member.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-xl font-black text-white">{member.name.charAt(0)}</span>
                      )}
                    </div>
                  )}
                </div>

                {viewMode === 'grid' && (
                  <div className="mt-auto px-6 pb-6 pt-0 flex space-x-2">
                    <button className="flex-1 px-4 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                      View Profile
                    </button>
                    <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-slate-100 hover:text-blue-600 transition-all border border-slate-200">
                      <ExternalLink size={16} />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-[48px] border border-slate-200 p-20 flex flex-col items-center justify-center text-center space-y-8 shadow-sm">
          <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center text-slate-300 shadow-inner">
            <Building2 size={48} />
          </div>
          <div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">No Matching Members</h3>
            <p className="text-slate-500 max-w-xs mx-auto">Try adjusting your filters or status selection to see more results.</p>
          </div>
          <button onClick={clearFilters} className="px-8 py-3.5 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all">
            Reset Filters
          </button>
        </div>
      )}

      {/* Profile Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-md" onClick={() => setSelectedMember(null)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-[40px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
            <div className={`relative h-36 flex-shrink-0 bg-gradient-to-br ${getPlaceholderStyle(selectedMember.name)}`}>
              <button onClick={() => setSelectedMember(null)} className="absolute top-6 right-6 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors z-10">
                <X size={20} />
              </button>
            </div>

            <div className="relative px-8 pb-8 flex-1 overflow-y-auto pt-20">
              <div className="absolute -top-14 left-8">
                <div className={`w-32 h-32 rounded-[40px] flex items-center justify-center border-4 border-white shadow-2xl overflow-hidden ${!selectedMember.logoUrl ? `bg-gradient-to-br ${getPlaceholderStyle(selectedMember.name)}` : 'bg-white'}`}>
                  {selectedMember.logoUrl ? <img src={selectedMember.logoUrl} alt="Logo" className="w-full h-full object-cover" /> : <span className="text-5xl font-black text-white">{selectedMember.name.charAt(0)}</span>}
                </div>
                <div className={`absolute -bottom-1 -right-1 p-2 rounded-2xl shadow-lg border-4 border-white text-white ${getMemberStatusInfo(selectedMember.expiryDate).dot}`}>
                  <CheckCircle2 size={18} />
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-3xl font-black text-slate-900 leading-tight mb-2">{selectedMember.name}</h2>
                <div className="flex gap-2">
                  <span className="text-blue-600 font-bold text-[10px] uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full flex items-center">
                    <Briefcase size={12} className="mr-2" /> {selectedMember.type.replace('_', ' ')}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border flex items-center ${getMemberStatusInfo(selectedMember.expiryDate).color}`}>
                    {getMemberStatusInfo(selectedMember.expiryDate).label}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <section>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center">
                    <Mail size={14} className="mr-2 text-blue-600" /> Member Contact
                  </h4>
                  {canSeeContact(selectedMember) ? (
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500"><User size={16} /></div>
                        <div><p className="text-[10px] font-bold text-slate-400 uppercase">Owner</p><p className="text-xs font-bold text-slate-700">{selectedMember.owner}</p></div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500"><Phone size={16} /></div>
                        <div><p className="text-[10px] font-bold text-slate-400 uppercase">Phone</p><p className="text-xs font-bold text-slate-700">{selectedMember.contact}</p></div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-slate-500"><Mail size={16} /></div>
                        <div><p className="text-[10px] font-bold text-slate-400 uppercase">Email</p><p className="text-xs font-bold text-slate-700">{selectedMember.email}</p></div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 text-center space-y-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 shadow-sm border border-slate-100 mx-auto"><Lock size={20} /></div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Contact Details Protected</p>
                        <p className="text-[10px] text-slate-500 font-medium">Restricted by member privacy settings.</p>
                      </div>
                    </div>
                  )}
                </section>

                <section>
                   <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center">
                    <ShieldCheck size={14} className="mr-2 text-blue-600" /> Membership Details
                  </h4>
                  <div className="bg-slate-900 rounded-[32px] p-6 text-white shadow-xl relative overflow-hidden">
                    <div className="absolute -right-4 -top-4 w-20 h-20 bg-blue-600/20 rounded-full blur-xl"></div>
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-1">Expiry Date</p>
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-lg font-black">{new Date(selectedMember.expiryDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      <QrCode size={20} className="text-white/20" />
                    </div>
                    <div className="space-y-2 pt-3 border-t border-white/10">
                      <div className="flex justify-between text-[10px]">
                        <span className="text-slate-400 uppercase">ID</span>
                        <span className="font-mono font-bold text-blue-400">{selectedMember.membershipId}</span>
                      </div>
                      <div className="flex justify-between text-[10px]">
                        <span className="text-slate-400 uppercase">District</span>
                        <span className="font-bold">{selectedMember.district}</span>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-100">
                <button className="flex-1 py-4 bg-blue-600 text-white rounded-2xl text-xs font-bold shadow-xl shadow-blue-200 flex items-center justify-center hover:bg-blue-700 transition-all">
                  <Globe size={16} className="mr-2" /> Visit Company Website
                </button>
                <button className="px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl text-xs font-bold hover:bg-slate-200 transition-all">
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Directory;
