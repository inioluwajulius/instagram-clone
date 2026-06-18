import React from "react";
import { Home as HomeIcon, Search, PlusSquare, Heart, User, Settings, Video } from "lucide-react";
import { motion } from "framer-motion";

const Sidebar = () => {
  const navItems = [
    { icon: HomeIcon, label: "Home", active: true },
    { icon: Search, label: "Search" },
    { icon: PlusSquare, label: "Create" },
    { icon: Video, label: "Reels" },
    { icon: Heart, label: "Notifications" },
    { icon: User, label: "Profile" },
  ];

  return (
    <aside className="hidden md:flex flex-col w-[244px] xl:w-[280px] h-screen border-r border-white/10 glassmorphism p-6 sticky top-0">
      <div className="mb-10 mt-2 px-2">
        <h1 className="text-3xl font-bold italic tracking-tighter bg-clip-text text-transparent bg-insta-gradient">
          Instagram
        </h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
            className={`flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer transition-colors ${
              item.active
                ? "bg-white/10 text-white font-bold"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <item.icon size={24} strokeWidth={item.active ? 2.5 : 2} />
            <span className="text-16">{item.label}</span>
          </motion.div>
        ))}
      </nav>

      <div className="mt-auto pt-6">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-4 px-4 py-3 rounded-xl cursor-pointer text-gray-400 hover:text-white hover:bg-white/5"
        >
          <Settings size={24} />
          <span className="text-16">Settings</span>
        </motion.div>
      </div>
    </aside>
  );
};

export default Sidebar;
