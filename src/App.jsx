import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import DailyChallenge from './components/DailyChallenge';
import UploadFlow from './components/UploadFlow';
import Journal from './components/Journal';
import { loadEntries, saveEntries } from './utils/storage';

function App() {
  const [view, setView] = useState('daily');
  const [activeTheme, setActiveTheme] = useState(null);
  const [entries, setEntries] = useState(() => loadEntries());

  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  const handleSaveEntry = (image, aiResult) => {
    if (!activeTheme) return;
    const newEntry = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      image,
      aiScore: aiResult.totalScore,
      aiComment: aiResult.comment,
      themeTitle: activeTheme.title,
      createdAt: new Date().toISOString(),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setView('journal');
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7] font-sans text-neutral-900 selection:bg-black/10">
      <Header />
      
      <main className="max-w-md mx-auto min-h-screen relative shadow-[0_0_80px_rgba(0,0,0,0.05)] bg-white">
        {view === 'daily' && (
          <DailyChallenge 
            onUploadStart={() => setView('upload')} 
            onThemeUpdate={setActiveTheme}
          />
        )}

        {view === 'upload' && activeTheme && (
          <UploadFlow 
            theme={activeTheme}
            onComplete={handleSaveEntry} 
            onCancel={() => setView('daily')} 
          />
        )}
        
        {view === 'upload' && !activeTheme && (
           <div className="flex h-screen items-center justify-center">
             <button onClick={() => setView('daily')} className="text-blue-500">Return to Daily</button>
           </div>
        )}

        {view === 'journal' && (
          <Journal posts={entries} />
        )}
      </main>

      {view !== 'upload' && <BottomNav currentView={view} setView={setView} />}
    </div>
  );
}

export default App;
