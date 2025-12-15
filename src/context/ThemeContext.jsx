import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => localStorage.getItem('darkModeType') || 'manual');
  const [isDarkManual, setIsDarkManual] = useState(() => {
    const saved = localStorage.getItem('darkModeManual');
    return saved ? JSON.parse(saved) : false;
  });
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  const isDark = mode === 'auto' ? systemDark : isDarkManual;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => setSystemDark(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    if (mode === 'manual') {
      localStorage.setItem('darkModeManual', JSON.stringify(isDarkManual));
    }
    localStorage.setItem('darkModeType', mode);
  }, [isDark, mode, isDarkManual]);

  // Prevent FOUC
  useEffect(() => {
    const root = document.documentElement;
    const initialDark = mode === 'auto' ? systemDark : isDarkManual;
    if (initialDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, []);

  const toggleMode = () => {
    setMode(prev => prev === 'manual' ? 'auto' : 'manual');
  };

  const toggleManualDark = () => {
    setIsDarkManual(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{
      mode,
      isDark,
      isDarkManual,
      systemDark,
      toggleMode,
      toggleManualDark
    }}>
      {children}
    </ThemeContext.Provider>
  );
};