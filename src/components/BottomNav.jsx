import React from 'react';
import { Zap, BookOpen } from 'lucide-react';

const BottomNav = ({ currentView, setView }) => {
  return (
    <div className="fixed bottom-6 left-6 right-6 z-50 max-w-md mx-auto">
      <nav className="bg-neutral-900/80 backdrop-blur-2xl text-white rounded-full px-6 py-4 flex justify-around items-center shadow-2xl shadow-black/20 border border-white/10">
        <button
          onClick={() => setView('daily')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
            currentView === 'daily' || currentView === 'upload' ? 'bg-white text-black font-semibold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Zap size={20} fill={currentView === 'daily' ? "currentColor" : "none"} />
          {currentView === 'daily' && <span className="text-sm">Today</span>}
        </button>
        <div className="w-px h-6 bg-white/10 mx-2"></div>
        <button
          onClick={() => setView('journal')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
            currentView === 'journal' ? 'bg-white text-black font-semibold' : 'text-neutral-400 hover:text-white'
          }`}
        >
          <BookOpen size={20} />
          {currentView === 'journal' && <span className="text-sm">Journal</span>}
        </button>
      </nav>
    </div>
  );
};

export default BottomNav;
