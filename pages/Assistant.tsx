
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Scale, Info, Globe, AlertCircle } from 'lucide-react';
import { chatWithPro, getComplianceHelp } from '../services/geminiService';

interface Message {
  role: 'assistant' | 'user';
  content: string;
  sources?: any[];
}

const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am your TNWSA AI Assistant. How can I help you with weighing scale regulations or association matters today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<'standard' | 'compliance'>('standard');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    try {
      if (mode === 'compliance') {
        const response = await getComplianceHelp(userMsg);
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: response.text, 
          sources: response.sources 
        }]);
      } else {
        const response = await chatWithPro(userMsg);
        setMessages(prev => [...prev, { role: 'assistant', content: response || 'Sorry, I encountered an error.' }]);
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'assistant', content: 'There was a problem connecting to the AI service. Please check your API key.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
            <Sparkles size={20} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">TNWSA AI Expert</h2>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Powered by Gemini Pro</span>
            </div>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => setMode('standard')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${mode === 'standard' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Assistant
          </button>
          <button 
            onClick={() => setMode('compliance')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${mode === 'compliance' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Compliance Search
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] flex space-x-3 ${m.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-blue-600'}`}>
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`p-4 rounded-2xl shadow-sm ${m.role === 'user' ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-800'}`}>
                <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</div>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-[10px] font-bold text-slate-500 uppercase mb-2 flex items-center">
                      <Globe size={10} className="mr-1" /> Source Grounding
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {m.sources.map((s, idx) => (
                        <a 
                          key={idx} 
                          href={s.web?.uri} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[10px] text-blue-600 font-medium hover:bg-blue-50"
                        >
                          {s.web?.title || 'Link'}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 p-4 rounded-2xl flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-100"></div>
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto flex items-end space-x-3">
          <div className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl p-2 flex flex-col focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition-all">
            <div className="px-2 py-1 flex items-center space-x-2">
              {mode === 'compliance' ? (
                <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-bold rounded flex items-center">
                  <Globe size={10} className="mr-1" /> Google Search Enabled
                </span>
              ) : (
                <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded flex items-center">
                  <Bot size={10} className="mr-1" /> Smart Assistant
                </span>
              )}
            </div>
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
              placeholder={mode === 'compliance' ? "Ask about legal rules, GST, or metrology acts..." : "Ask me anything..."}
              className="w-full bg-transparent border-none focus:ring-0 text-sm py-2 px-2 resize-none max-h-32"
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className={`p-3 rounded-2xl transition-all ${!input.trim() || loading ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700'}`}
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-center text-[10px] text-slate-400 mt-3 font-medium">
          AI generated responses should be verified against official Government Gazettes.
        </p>
      </div>
    </div>
  );
};

export default Assistant;
