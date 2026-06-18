import React, { useState } from "react";
import { Home as HomeIcon, Search, PlusSquare, Heart, User, Settings, Video, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import CreatePostModal from "./CreatePostModal";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const navItems = [
    { icon: HomeIcon, label: "Home", path: "/home" },
    { icon: Search, label: "Explore", path: "/explore" },
    { icon: Video, label: "Reels", path: "/reels" },
    { icon: MessageCircle, label: "Messages", path: "/messages" },
    { icon: Heart, label: "Notifications", path: "/notifications" },
    { icon: PlusSquare, label: "Create", action: () => setIsCreateOpen(true) },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  return (
    <>
      <aside className="hidden md:flex flex-col w-[72px] xl:w-[244px] h-screen border-r border-white/10 glassmorphism py-6 sticky top-0 z-40">
        <div className="mb-10 px-6 hidden xl:block">
          <h1 className="text-3xl font-bold italic tracking-tighter bg-clip-text text-transparent bg-insta-gradient cursor-pointer" onClick={() => navigate('/home')}>
            Instagram
          </h1>
        </div>
        <div className="mb-10 flex justify-center xl:hidden cursor-pointer" onClick={() => navigate('/home')}>
          {/* A small logo icon for collapsed state */}
          <div className="w-10 h-10 rounded-xl bg-insta-gradient flex items-center justify-center text-white font-bold italic text-xl">
            I
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-3 xl:px-4">
          {navItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  if (item.action) item.action();
                  else if (item.path) navigate(item.path);
                }}
                className={`flex items-center gap-4 p-3 xl:px-4 xl:py-3 rounded-xl cursor-pointer transition-colors justify-center xl:justify-start ${
                  isActive
                    ? "bg-white/10 text-white font-bold"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <item.icon size={28} strokeWidth={isActive ? 2.5 : 2} className="shrink-0" />
                <span className="text-16 hidden xl:block">{item.label}</span>
              </motion.div>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 px-3 xl:px-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-4 p-3 xl:px-4 xl:py-3 rounded-xl cursor-pointer text-gray-400 hover:text-white hover:bg-white/5 justify-center xl:justify-start"
          >
            <Settings size={28} className="shrink-0" />
            <span className="text-16 hidden xl:block">Settings</span>
          </motion.div>
        </div>
      </aside>
      
      <CreatePostModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </>
  );
};

export default Sidebar;
