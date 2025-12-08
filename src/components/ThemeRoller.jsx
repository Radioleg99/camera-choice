import React, { useState } from 'react';
import { Dices, Shuffle, ChevronRight } from 'lucide-react';
import { THEMES } from '../constants/themes';

const ThemeRoller = ({ onRollComplete }) => {
  const [isRolling, setIsRolling] = useState(false);
  const [displayTheme, setDisplayTheme] = useState(THEMES[0]);

  const handleRoll = () => {
    setIsRolling(true);
    let count = 0;
    const maxCount = 20;
    const speed = 100;

    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * THEMES.length);
      setDisplayTheme(THEMES[randomIdx]);
      count++;

      if (count >= maxCount) {
        clearInterval(interval);
        const finalThemeIdx = Math.floor(Math.random() * THEMES.length);
        const finalTheme = { 
          ...THEMES[finalThemeIdx], 
          date: new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })
        };
        
        setTimeout(() => {
          setIsRolling(false);
          onRollComplete(finalTheme);
        }, 500);
      }
    }, speed);
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 space-y-12 animate-in fade-in duration-700">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-neutral-900">今日挑战</h2>
        <p className="text-neutral-500">抽取你的专属摄影任务</p>
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center">
        {isRolling && (
          <>
            <div className="absolute inset-0 border-4 border-black/5 rounded-full animate-ping duration-1000" />
            <div className="absolute inset-4 border-4 border-black/10 rounded-full animate-pulse" />
          </>
        )}

        <div className={`
          w-48 h-64 bg-white rounded-3xl shadow-2xl border border-neutral-100 
          flex flex-col items-center justify-center p-6 text-center space-y-4
          transition-all duration-100
          ${isRolling ? 'scale-105 rotate-1' : 'hover:scale-105 hover:-rotate-1'}
        `}>
          {isRolling ? (
             <Shuffle size={48} className="text-indigo-500 animate-spin" style={{ animationDuration: '2s' }} />
          ) : (
             <Dices size={48} className="text-neutral-900" />
          )}
          
          <div className="font-bold text-neutral-900 text-lg leading-tight transition-all">
            {isRolling ? displayTheme.title : "Ready?"}
          </div>
          
          {isRolling && (
            <div className="text-xs text-neutral-400 animate-pulse">Rolling...</div>
          )}
        </div>
      </div>

      <button
        onClick={handleRoll}
        disabled={isRolling}
        className="w-full max-w-xs py-5 bg-black text-white rounded-2xl font-bold text-xl shadow-xl shadow-black/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
      >
        {isRolling ? "抽取中..." : "掷骰子抽取主题"}
        {!isRolling && <ChevronRight className="opacity-50" />}
      </button>
    </div>
  );
};

export default ThemeRoller;
