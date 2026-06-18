import React from "react";
import { Home as HomeIcon, Search, PlusSquare, Video, User } from "lucide-react";
import { motion } from "framer-motion";

const BottomNav = () => {
  const navItems = [
    { icon: HomeIcon, label: "Home", active: true },
    { icon: Search, label: "Search" },
    { icon: PlusSquare, label: "Create", isSpecial: true },
    { icon: Video, label: "Reels" },
    { icon: User, label: "Profile" },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 w-full glassmorphism border-t border-white/10 px-6 py-4 z-50 rounded-t-3xl">
      <div className="flex justify-between items-center relative">
        {navItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`cursor-pointer ${
              item.isSpecial ? "relative -top-6" : ""
            }`}
          >
            {item.isSpecial ? (
              <div className="w-14 h-14 rounded-full bg-insta-gradient flex items-center justify-center shadow-neon">
                <item.icon size={28} className="text-white" />
              </div>
            ) : (
              <item.icon
                size={26}
                className={item.active ? "text-white" : "text-gray-500"}
                strokeWidth={item.active ? 2.5 : 2}
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BottomNav;
