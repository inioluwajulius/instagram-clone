import React from "react";
import { Heart, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const HomeTopBar = () => {
  return (
    <div className="md:hidden w-full h-16 glassmorphism border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-50 transition-colors duration-300">
      {/* Instagram wordmark */}
      <h1 className="text-2xl font-bold italic tracking-tighter bg-clip-text text-transparent bg-insta-gradient">
        Instagram
      </h1>

      {/* Action icons */}
      <div className="flex items-center gap-5 text-white">
        <motion.button whileTap={{ scale: 0.8 }} aria-label="Likes">
          <Heart size={24} />
        </motion.button>
        <motion.button whileTap={{ scale: 0.8 }} aria-label="Messages">
          <MessageCircle size={24} />
        </motion.button>
      </div>
    </div>
  );
};

export default HomeTopBar;
