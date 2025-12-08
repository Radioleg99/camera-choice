import React from 'react';
import { User } from 'lucide-react';

const Header = () => (
  <header className="sticky top-0 z-50 pt-safe-top pb-2 px-6 flex justify-between items-end h-24 bg-white/80 backdrop-blur-xl border-b border-white/20 text-neutral-900 transition-all">
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Focus</h1>
      <p className="text-xs text-neutral-500 font-medium uppercase tracking-wider">Daily Photography</p>
    </div>
    <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center border border-neutral-200 shadow-sm">
      <User size={16} className="text-neutral-600" />
    </div>
  </header>
);

export default Header;
