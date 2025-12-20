import React, { createContext, useContext, useState, useEffect } from 'react';

// Create the Theme context
const ThemeContext = createContext();

// Custom hook to access the theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// ThemeProvider component to manage the theme state and provide context
export const ThemeProvider = ({ children }) => {
  // State management for theme mode and dark mode preference
  const [mode, setMode] = useState(() => localStorage.getItem('darkModeType') || 'manual');
  const [isDarkManual, setIsDarkManual] = useState(() => {
    const saved = localStorage.getItem('darkModeManual');
    return saved ? JSON.parse(saved) : false;
  });

  // State for system's dark mode preference
  const [systemDark, setSystemDark] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);

  // Determine the current dark mode state
  const isDark = mode === 'auto' ? systemDark : isDarkManual;

  // Update the system's dark mode preference when it changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => setSystemDark(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Sync the theme changes to the root element and localStorage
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

  // Prevent FOUC (Flash of Unstyled Content) on initial render
  useEffect(() => {
    const root = document.documentElement;
    const initialDark = mode === 'auto' ? systemDark : isDarkManual;
    if (initialDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, []);

  // Toggle between 'manual' and 'auto' mode
  const toggleMode = () => {
    setMode((prev) => (prev === 'manual' ? 'auto' : 'manual'));
  };

  // Toggle manual dark mode setting
  const toggleManualDark = () => {
    setIsDarkManual((prev) => !prev);
  };

  return (
    <ThemeContext.Provider
      value={{
        mode,
        isDark,
        isDarkManual,
        systemDark,
        toggleMode,
        toggleManualDark,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
