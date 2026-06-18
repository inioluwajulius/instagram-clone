import React from "react";
import { motion } from "framer-motion";

const StoriesRow = () => {
  const stories = Array.from({ length: 15 }, (_, i) => ({
    id: i + 1,
    username: `user${i + 1}`,
    avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
    isUser: i === 0,
  }));

  return (
    <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 pt-2">
      {stories.map((story) => (
        <motion.div
          key={story.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center min-w-[70px] cursor-pointer group"
        >
          <div className={`relative rounded-full p-[3px] ${story.isUser ? 'bg-white/20' : 'bg-insta-gradient'}`}>
            <div className="bg-background rounded-full p-[2px]">
              <img
                className="w-16 h-16 rounded-full object-cover border border-white/10"
                src={story.avatar}
                alt={story.username}
              />
            </div>
            {story.isUser && (
              <div className="absolute bottom-0 right-0 bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center border-2 border-background text-lg font-bold">
                +
              </div>
            )}
          </div>
          <span className="text-12 truncate mt-2 text-center text-gray-300 group-hover:text-white transition-colors">
            {story.isUser ? 'Your Story' : story.username}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default StoriesRow;
