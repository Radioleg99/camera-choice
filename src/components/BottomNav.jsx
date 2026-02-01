import React from 'react';
import { Sun, Calendar } from 'lucide-react';

const BottomNav = ({ currentView, setView }) => {
  return (
    <div className="fixed bottom-6 left-4 right-4 z-50 max-w-md mx-auto">
      <nav className="bg-white/80 backdrop-blur-xl rounded-2xl px-2 py-2 flex shadow-lg shadow-neutral-900/5 border border-neutral-200/50">
        <button
          onClick={() => setView('today')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
            currentView === 'today' 
              ? 'bg-neutral-900 text-white shadow-md' 
              : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
          }`}
        >
          <Sun className="w-5 h-5" />
          <span className="text-sm font-medium">今日</span>
        </button>
        <button
          onClick={() => setView('month')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all duration-300 ${
            currentView === 'month' 
              ? 'bg-neutral-900 text-white shadow-md' 
              : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-sm font-medium">本月</span>
        </button>
      </nav>
    </div>
  );
};

export default BottomNav;
