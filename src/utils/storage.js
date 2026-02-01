const ENTRIES_KEY = 'life_record_entries';

export const loadEntries = () => {
  try {
    const stored = localStorage.getItem(ENTRIES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.error("Entries load error", e);
    return [];
  }
};

export const saveEntries = (entries) => {
  try {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify(entries));
  } catch (e) {
    console.error("Entries save error", e);
  }
};

// 获取特定日期的记录
export const getEntryByDate = (entries, dateStr) => {
  return entries.find(e => e.date === dateStr);
};

// 获取特定月份的记录
export const getEntriesByMonth = (entries, year, month) => {
  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
  return entries.filter(e => e.date.startsWith(monthStr));
};
