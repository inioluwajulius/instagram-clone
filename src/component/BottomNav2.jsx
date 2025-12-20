import { Film, Home, PlusSquare, Search, User } from "lucide-react";
import React, { useState } from "react";

const TABS = [
  { id: "home", icon: Home },
  { id: "search", icon: Search },
  { id: "create", icon: PlusSquare },
  { id: "reels", icon: Film },
  { id: "profile", icon: User },
];

const BottomNav2 = () => {
  const [activeTab, setActiveTab] = useState("home");
  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 border-t bg-white">
        <div className="flex justify-around py-2">
          {TABS.map(({ id, icon: Icon }) => {
            const isActive = activeTab === id;

            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className="active:scale-90 transition-transform"
                aria-label={id}
              >
                <Icon
                  size={26}
                  className={
                    isActive ? "text-black fill-black" : "text-gray-400"
                  }
                />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default BottomNav2;
