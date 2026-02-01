import React, { useEffect, useState, useMemo } from 'react';
import BottomNav from './components/BottomNav';
import TodayView from './components/TodayView';
import MonthView from './components/MonthView';
import { loadEntries, saveEntries } from './utils/storage';

function App() {
  const [view, setView] = useState('today');
  const [entries, setEntries] = useState(() => loadEntries());

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  const handlePhotoSaved = (entry) => {
    setEntries((prev) => [entry, ...prev]);
  };

  // 获取今日的记录
  const todayEntry = useMemo(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    return entries.find(e => e.date === todayStr);
  }, [entries]);

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900">
      <main className="max-w-md mx-auto min-h-screen relative bg-neutral-50">
        {view === 'today' && (
          <TodayView 
            onPhotoSaved={handlePhotoSaved}
            todayEntry={todayEntry}
          />
        )}

        {view === 'month' && (
          <MonthView entries={entries} />
        )}
      </main>

      <BottomNav currentView={view} setView={setView} />
    </div>
  );
}

export default App;
