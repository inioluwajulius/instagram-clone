import React from "react";

const HomeTopBar = () => {
  return (
    <div className="max-w-md mx-auto h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 sticky top-0 z-50 max-w-md mx-auto transition-colors duration-300">
      {/* Instagram wordmark */}
      <span className="text-xl font-bold tracking-tight text-black dark:text-white">Instagram</span>

      {/* Action icons */}
      <div className="flex items-center gap-4 text-xl text-black dark:text-white">
        <button aria-label="Likes">♡</button>
        <button aria-label="Messages">✉</button>
      </div>
    </div>
  );
};

export default HomeTopBar;
