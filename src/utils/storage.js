const STORAGE_KEY = 'focus_app_daily_theme';
const ENTRIES_KEY = 'focus_app_entries';

export const getStoredTheme = () => {
  const todayStr = new Date().toLocaleDateString();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed.date === todayStr) {
        return parsed.theme;
      }
    }
  } catch (e) {
    console.error("Storage error", e);
  }
  return null;
};

export const setStoredTheme = (theme) => {
  const todayStr = new Date().toLocaleDateString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: todayStr, theme }));
};

export const clearStoredTheme = () => {
  localStorage.removeItem(STORAGE_KEY);
};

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
