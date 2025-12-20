import React from 'react';
import { useTheme } from '../context/ThemeContext'; // Path may vary
import { Sun, Moon } from 'lucide-react'; // Using lucide-react for icons

const ThemeToggle = () => {
  const { mode, isDarkManual, toggleMode, toggleManualDark } = useTheme();

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col sm:flex-row items-end sm:items-center gap-2">
      <button
        onClick={toggleMode}
        className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 text-sm font-medium"
        aria-label="Switch between auto and manual mode"
      >
        {mode === 'manual' ? 'Auto' : 'Manual'}
      </button>

      {mode === 'manual' && (
        <button
          onClick={toggleManualDark}
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-200 flex items-center gap-1"
          aria-label={`Switch to ${isDarkManual ? 'Light' : 'Dark'} mode`}
        >
          {isDarkManual ? (
            <>
              <Sun size={18} className="text-yellow-400" />
              <span className="text-sm">Light</span>
            </>
          ) : (
            <>
              <Moon size={18} className="text-blue-400" />
              <span className="text-sm">Dark</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default ThemeToggle;
