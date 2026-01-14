
import React, { useState, useEffect } from 'react';
// Added missing Info icon to the imports from lucide-react
import { Camera, MapPin, Building2, FileText, Sparkles, Wand2, CheckCircle, Lock, Eye, EyeOff, ShieldCheck, Info } from 'lucide-react';
import { generateMemberBanner } from '../services/geminiService';

const Profile: React.FC = () => {
  const [businessName, setBusinessName] = useState('Precision Systems Pvt Ltd');
  const [bannerUrl, setBannerUrl] = useState('https://picsum.photos/seed/precision/1200/400');
  const [generating, setGenerating] = useState(false);
  
  // Visibility setting
  const [isPublicContact, setIsPublicContact] = useState(() => {
    const saved = localStorage.getItem('tnwsa_profile_visibility');
    return saved ? JSON.parse(saved) : true;
  });

  const handleGenerateBanner = async () => {
    setGenerating(true);
    // Safely access aistudio from window as it is pre-configured in the environment
    const aistudio = (window as any).aistudio;
    
    try {
      // Per Gemini API guidelines, users must select their own API key for gemini-3-pro-image-preview
      if (aistudio && !(await aistudio.hasSelectedApiKey())) {
        await aistudio.openSelectKey();
        // Proceed immediately as instructed by race condition guidelines
      }

      const url = await generateMemberBanner(businessName);
      if (url) setBannerUrl(url);
    } catch (err: any) {
      console.error(err);
      // Reset and prompt for key again if specific error occurs
      if (err.message?.includes("Requested entity was not found.") && aistudio) {
        await aistudio.openSelectKey();
      }
    } finally {
      setGenerating(false);
    }
  };

  const toggleVisibility = () => {
    const newVal = !isPublicContact;
    setIsPublicContact(newVal);
    localStorage.setItem('tnwsa_profile_visibility', JSON.stringify(newVal));
  };

  return (
    <div className="p-6 space-y-6 pb-20">
      <div className="relative">
        <div className="h-64 rounded-3xl overflow-hidden relative group">
          <img src={bannerUrl} alt="Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
          <div className="absolute bottom-6 right-6">
            <button 
              onClick={handleGenerateBanner}
              disabled={generating}
              className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-xl text-xs font-bold text-slate-800 flex items-center space-x-2 shadow-lg hover:bg-white transition-all disabled:opacity-50"
            >
              {generating ? (
                <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Wand2 size={14} className="text-blue-600" />
              )}
              <span>{generating ? 'AI Generating...' : 'Generate AI Banner'}</span>
            </button>
          </div>
        </div>

        <div className="absolute -bottom-12 left-12 flex items-end space-x-6">
          <div className="w-32 h-32 bg-white rounded-3xl p-1 shadow-2xl relative">
            <img src="https://picsum.photos/seed/logo/200/200" className="w-full h-full rounded-[20px] object-cover" alt="Logo" />
            <button className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-all border-4 border-white">
              <Camera size={16} />
            </button>
          </div>
          <div className="mb-2 pb-2">
            <div className="flex items-center space-x-2">
              <h1 className="text-3xl font-black text-slate-900 drop-shadow-sm">{businessName}</h1>
              <CheckCircle size={20} className="text-blue-500" />
            </div>
            <p className="text-slate-500 font-medium flex items-center">
              <MapPin size={14} className="mr-1" /> Coimbatore Industrial Area, Tamil Nadu
            </p>
          </div>
        </div>
      </div>

      <div className="pt-16 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Visibility Control Card */}
          <div className="bg-white rounded-[40px] border border-slate-200 p-8 shadow-sm">
             <div className="flex flex-col md:flex-row items-center justify-between gap-6">
               <div className="flex items-center space-x-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${isPublicContact ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                    {isPublicContact ? <Eye size={24} /> : <EyeOff size={24} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">Directory Visibility</h3>
                    <p className="text-xs text-slate-500 font-medium">Control who can see your contact information in the association directory.</p>
                  </div>
               </div>
               
               <button 
                onClick={toggleVisibility}
                className={`relative inline-flex h-8 w-16 items-center rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${isPublicContact ? 'bg-blue-600' : 'bg-slate-300'}`}
               >
                  <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-md transition-all ${isPublicContact ? 'translate-x-9' : 'translate-x-1'}`} />
               </button>
             </div>
             
             <div className="mt-6 pt-6 border-t border-slate-50 flex items-start space-x-3">
                <Info size={16} className="text-slate-400 mt-0.5" />
                <p className="text-[10px] text-slate-400 font-medium italic">
                  {isPublicContact 
                    ? "Currently, your phone and email are visible to all registered association members. Public visitors see a masked version."
                    : "Currently, your contact details are hidden from everyone. Only association admins can view your data for administrative purposes."
                  }
                </p>
             </div>
          </div>

          <div className="bg-white rounded-[40px] border border-slate-200 p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-900 flex items-center">
                <Building2 size={20} className="mr-2 text-blue-600" /> Business Details
              </h3>
              <button className="px-4 py-1.5 border border-slate-200 text-slate-600 text-sm font-bold rounded-xl hover:bg-slate-50">Edit Profile</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">GST Number</label>
                <p className="text-sm font-bold text-slate-800">33AAACP1234A1Z1</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Business Type</label>
                <p className="text-sm font-bold text-slate-800">Manufacturer & Exporter</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Operating Since</label>
                <p className="text-sm font-bold text-slate-800">2012</p>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Association Segment</label>
                <p className="text-sm font-bold text-slate-800">Industrial & Laboratory Scales</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[40px] border border-slate-200 p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 flex items-center mb-8">
              <FileText size={20} className="mr-2 text-blue-600" /> Compliance Documents
            </h3>
            <div className="space-y-4">
              {[
                { name: 'Legal Metrology License 2024.pdf', size: '2.4 MB', date: 'June 12, 2024' },
                { name: 'GST Certificate.pdf', size: '1.1 MB', date: 'Jan 05, 2024' },
              ].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-red-500 shadow-sm border border-slate-100">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{doc.name}</p>
                      <p className="text-[10px] text-slate-400">{doc.size} • Uploaded {doc.date}</p>
                    </div>
                  </div>
                  <button className="text-blue-600 text-xs font-bold hover:underline">Download</button>
                </div>
              ))}
              <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-[28px] text-slate-400 text-sm font-bold hover:border-blue-400 hover:text-blue-600 transition-all flex items-center justify-center bg-slate-50/50">
                + Upload New Certification
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[40px] p-8 text-white shadow-xl shadow-blue-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
               <ShieldCheck size={120} />
            </div>
            <h4 className="text-lg font-bold mb-4">Membership Plan</h4>
            <div className="space-y-6 relative z-10">
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-100">Tier</span>
                <span className="text-sm font-bold">Premium Annual</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-blue-100">Expiry</span>
                <span className="text-sm font-bold">Aug 14, 2024</span>
              </div>
              <div className="bg-white/10 rounded-3xl p-5 border border-white/10">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
                  <span>Usage Cycle</span>
                  <span>85% Complete</span>
                </div>
                <div className="w-full bg-blue-900/30 h-1.5 rounded-full overflow-hidden">
                  <div className="w-[85%] h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                </div>
              </div>
              <button className="w-full py-4 bg-white text-blue-600 rounded-2xl font-bold text-sm shadow-xl hover:translate-y-[-2px] transition-all">
                Renew Membership
              </button>
            </div>
          </div>

          <div className="bg-slate-900 rounded-[40px] p-8 text-white relative overflow-hidden">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-600/20 rounded-full blur-2xl"></div>
             <div className="flex items-center space-x-2 mb-4">
               <Sparkles className="text-blue-400" size={18} />
               <h4 className="font-bold">Privacy Center</h4>
             </div>
             <p className="text-sm text-slate-400 leading-relaxed mb-6">
               Your business data is protected by the association's digital governance framework. You can request a complete data export from the admin panel.
             </p>
             <div className="flex flex-col space-y-2">
                <button className="text-blue-400 font-bold text-xs flex items-center group text-left">
                  <Lock size={14} className="mr-2" /> Data Privacy Policy
                </button>
                <button className="text-blue-400 font-bold text-xs flex items-center group text-left">
                  <CheckCircle size={14} className="mr-2" /> Compliance Audit Trail
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
