import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { mode, isDarkManual, toggleMode, toggleManualDark } = useTheme();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col sm:flex-row items-end sm:items-center gap-2">
      <button
        onClick={toggleMode}
        className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 text-sm font-medium"
      >
        {mode === 'manual' ? 'Auto' : 'Manual'}
      </button>
      {mode === 'manual' && (
        <button
          onClick={toggleManualDark}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center gap-1"
        >
          {isDarkManual ? (
            <>
              <span>☀️</span>
              <span className="text-sm">Light</span>
            </>
          ) : (
            <>
              <span>🌙</span>
              <span className="text-sm">Dark</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default ThemeToggle;