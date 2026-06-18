import React, { useState } from "react";
import { Home, Search, PlusSquare, Video, User } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import CreatePostModal from "./CreatePostModal";

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", path: "/home" },
    { icon: Search, label: "Explore", path: "/explore" },
    { icon: PlusSquare, label: "Create", action: () => setIsCreateOpen(true), isCenter: true },
    { icon: Video, label: "Reels", path: "/reels" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <>
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm h-16 glassmorphism rounded-full border border-white/10 shadow-glass flex items-center justify-around px-4 z-50">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path;

          if (item.isCenter) {
            return (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={item.action}
                className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white shadow-neon -mt-6 border-4 border-[#0a0a0a]"
              >
                <item.icon size={24} />
              </motion.button>
            );
          }

          return (
            <motion.button
              key={index}
              whileTap={{ scale: 0.8 }}
              onClick={() => item.path && navigate(item.path)}
              className={`p-2 transition-colors ${
                isActive ? "text-primary" : "text-gray-400 hover:text-white"
              }`}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            </motion.button>
          );
        })}
      </div>
      
      <CreatePostModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </>
  );
};

export default BottomNav;
