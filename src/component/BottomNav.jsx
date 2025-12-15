import React from "react";

const BottomNav = () => {
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 h-14 bg-white border-t flex items-center justify-around max-w-md mx-auto">
        <button className="text-xl" aria-label="Home">
          ⌂
        </button>
        <button className="text-xl" aria-label="Search">
          🔍
        </button>
        <button className="text-xl" aria-label="Create">
          ➕
        </button>
        <button className="text-xl" aria-label="Reels">
          ▶
        </button>
        <button className="text-xl" aria-label="Profile">
          ◎
        </button>
      </div>
    </>
  );
};

export default BottomNav;
