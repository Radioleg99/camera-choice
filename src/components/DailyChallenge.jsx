import React, { useEffect, useState } from 'react';
import { RefreshCw, Camera, Lightbulb, Aperture } from 'lucide-react';
import AdvisorModal from './AdvisorModal';
import ThemeRoller from './ThemeRoller';
import { getStoredTheme, setStoredTheme, clearStoredTheme } from '../utils/storage';

const DailyChallenge = ({ onUploadStart, onThemeUpdate }) => {
  const [currentTheme, setCurrentTheme] = useState(null);
  const [showAdvisor, setShowAdvisor] = useState(false);
  
  useEffect(() => {
    const saved = getStoredTheme();
    if (saved) {
      setCurrentTheme(saved);
      if (onThemeUpdate) onThemeUpdate(saved);
    }
  }, [onThemeUpdate]);

  const handleRollComplete = (theme) => {
    setStoredTheme(theme);
    setCurrentTheme(theme);
    if (onThemeUpdate) onThemeUpdate(theme);
  };

  const handleReRoll = () => {
    if (confirm("确定要重新抽取吗？今天的随机结果将丢失。")) {
      clearStoredTheme();
      setCurrentTheme(null);
      if (onThemeUpdate) onThemeUpdate(null);
    }
  };

  if (!currentTheme) {
    return <ThemeRoller onRollComplete={handleRollComplete} />;
  }
  
  return (
    <div className="px-6 pb-32 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <AdvisorModal 
        isOpen={showAdvisor} 
        onClose={() => setShowAdvisor(false)} 
        theme={currentTheme}
      />

      <div className="mb-6 flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold text-neutral-900 mb-1">{currentTheme.date}</h2>
          <p className="text-neutral-500 font-medium">Today's Mission</p>
        </div>
        <button onClick={handleReRoll} className="p-2 text-neutral-300 hover:text-neutral-500 transition-colors">
          <RefreshCw size={14} />
        </button>
      </div>

      <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl shadow-neutral-200/50 aspect-[4/5] group bg-neutral-100">
        <img 
          src={currentTheme.imageUrl} 
          alt={currentTheme.title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="inline-flex px-3 py-1 bg-white/20 backdrop-blur-md border border-white/10 rounded-full text-xs font-bold mb-4">
            {currentTheme.category}
          </div>
          <h3 className="text-3xl font-bold mb-2 leading-tight">{currentTheme.title}</h3>
          <p className="text-white/80 text-sm leading-relaxed mb-6 line-clamp-2">
            {currentTheme.description}
          </p>

          <div className="flex gap-3">
             <button 
               onClick={onUploadStart}
               className="flex-1 bg-white text-black py-4 rounded-2xl font-bold text-sm hover:bg-neutral-100 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg"
             >
               <Camera size={18} />
               开始拍摄
             </button>
             <button 
               onClick={() => setShowAdvisor(true)}
               className="w-14 h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl flex items-center justify-center hover:bg-white/20 active:scale-95 transition-all text-white"
             >
               <Lightbulb size={24} />
             </button>
          </div>
        </div>
      </div>

      <div className="mt-6 p-6 bg-white rounded-[2rem] shadow-xl shadow-neutral-100 border border-neutral-100 flex gap-4 items-start animate-in slide-in-from-bottom-4 duration-1000 delay-300 fill-mode-backwards">
        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-blue-500">
          <Aperture size={20} />
        </div>
        <div>
           <h4 className="font-bold text-neutral-900 mb-1 text-sm">Pro Tip</h4>
           <p className="text-neutral-500 text-sm leading-relaxed">{currentTheme.tip}</p>
        </div>
      </div>
    </div>
  );
};

export default DailyChallenge;
