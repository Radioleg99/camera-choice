import React, { useState } from 'react';
import { Sparkles, X, ChevronRight } from 'lucide-react';
import { generateExecutionPlan } from '../services/gemini';

const AdvisorModal = ({ isOpen, onClose, theme }) => {
  const [userIdea, setUserIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState(null);

  const handleGetAdvice = async () => {
    if (!userIdea.trim()) return;
    setLoading(true);
    const result = await generateExecutionPlan(userIdea, theme);
    setAdvice(result);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white/90 backdrop-blur-2xl w-full max-w-md rounded-[2rem] overflow-hidden shadow-2xl border border-white/40 animate-in slide-in-from-bottom-10 duration-300"
        style={{ maxHeight: '85vh' }}
      >
        <div className="p-6 space-y-5 overflow-y-auto">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-neutral-900 flex items-center gap-2">
              <Sparkles className="text-indigo-500" size={18} /> AI 创意顾问
            </h3>
            <button onClick={onClose} className="p-2 bg-neutral-100 rounded-full hover:bg-neutral-200 transition-colors">
              <X size={18} className="text-neutral-600" />
            </button>
          </div>

          {!advice ? (
            <>
              <p className="text-neutral-500 text-sm leading-relaxed">
                有一个拍摄想法但不知道怎么拍？告诉我，我会根据今日主题 
                <span className="font-bold text-neutral-800 mx-1">{theme.title}</span> 
                给你具体的操作建议。
              </p>
              <textarea 
                placeholder="例如：我想拍桌子上的一杯水..." 
                value={userIdea}
                onChange={(e) => setUserIdea(e.target.value)}
                className="w-full bg-white/50 h-32 p-4 rounded-2xl border border-neutral-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition-all resize-none text-neutral-800 placeholder:text-neutral-400"
              />
              <button 
                onClick={handleGetAdvice}
                disabled={loading || !userIdea.trim()}
                className="w-full py-4 bg-black text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-lg shadow-black/20"
              >
                {loading ? <div className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" /> : <>获取执行方案 <ChevronRight size={18} /></>}
              </button>
            </>
          ) : (
            <div className="space-y-4">
               <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                 <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">YOUR IDEA</div>
                 <div className="text-indigo-900 font-medium">"{userIdea}"</div>
               </div>
               
               <div className="space-y-3">
                 {advice.map((item, idx) => (
                   <div key={idx} className="flex gap-4 p-3 hover:bg-white/50 rounded-2xl transition-colors">
                     <div className="w-8 h-8 shrink-0 bg-neutral-100 rounded-full flex items-center justify-center font-bold text-neutral-500 text-sm">
                       {idx + 1}
                     </div>
                     <div>
                       <div className="font-bold text-neutral-900 text-sm mb-1">{item.step}</div>
                       <div className="text-neutral-600 text-sm leading-relaxed">{item.detail}</div>
                     </div>
                   </div>
                 ))}
               </div>
               
               <button 
                 onClick={() => setAdvice(null)}
                 className="w-full py-3.5 bg-neutral-100 text-neutral-900 font-bold rounded-2xl hover:bg-neutral-200 transition-colors"
               >
                 换个想法
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdvisorModal;
