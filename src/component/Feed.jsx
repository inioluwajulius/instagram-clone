import React, { useState } from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { motion } from "framer-motion";

const Feed = () => {
  const posts = Array.from({ length: 5 }).map((_, i) => ({
    id: i + 1,
    username: `user${i + 1}`,
    avatar: `https://i.pravatar.cc/150?img=${i + 1}`,
    image: `https://picsum.photos/seed/${i + 10}/800/800`,
    caption: "Living my best life in the digital space. ✨ Exploring new frontiers in UI/UX design. What do you think of this aesthetic?",
    likes: Math.floor(Math.random() * 1000) + 100,
    comments: Math.floor(Math.random() * 100) + 10,
    time: `${i + 2}h ago`
  }));

  return (
    <div className="flex flex-col gap-8 pb-20 w-full max-w-[470px] mx-auto">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

const PostCard = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="glassmorphism rounded-3xl overflow-hidden border border-white/10 shadow-glass"
    >
      {/* Post header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-insta-gradient p-[2px]">
            <img src={post.avatar} alt="avatar" className="w-full h-full rounded-full border-2 border-background object-cover" />
          </div>
          <div>
            <span className="font-semibold text-14 group-hover:text-primary transition-colors">{post.username}</span>
            <p className="text-12 text-gray-500">{post.time}</p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-white transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post image */}
      <div 
        className="w-full aspect-square bg-surfaceLight relative overflow-hidden group cursor-pointer"
        onDoubleClick={() => setLiked(true)}
      >
        <img src={post.image} alt="post content" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        
        {/* Double tap heart animation overlay (simplified) */}
        {liked && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <Heart size={100} className="text-white drop-shadow-2xl fill-white" />
          </motion.div>
        )}
      </div>

      {/* Actions */}
      <div className="px-4 py-3 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button 
              whileTap={{ scale: 0.8 }}
              onClick={() => setLiked(!liked)}
              className={`${liked ? 'text-primary' : 'text-white hover:text-gray-300'} transition-colors`}
            >
              <Heart size={24} className={liked ? "fill-primary" : ""} />
            </motion.button>
            <motion.button whileTap={{ scale: 0.8 }} className="text-white hover:text-gray-300 transition-colors">
              <MessageCircle size={24} />
            </motion.button>
            <motion.button whileTap={{ scale: 0.8 }} className="text-white hover:text-gray-300 transition-colors">
              <Send size={24} />
            </motion.button>
          </div>
          <motion.button 
            whileTap={{ scale: 0.8 }} 
            onClick={() => setSaved(!saved)}
            className={`${saved ? 'text-white' : 'text-white hover:text-gray-300'} transition-colors`}
          >
            <Bookmark size={24} className={saved ? "fill-white" : ""} />
          </motion.button>
        </div>

        {/* Likes */}
        <p className="font-semibold text-14">
          {liked ? post.likes + 1 : post.likes} likes
        </p>

        {/* Caption */}
        <div className="text-14 leading-relaxed">
          <span className="font-bold mr-2 cursor-pointer hover:underline">{post.username}</span>
          <span className="text-gray-300">{post.caption}</span>
        </div>

        {/* Comments link */}
        <button className="text-14 text-gray-500 text-left hover:text-gray-400 transition-colors">
          View all {post.comments} comments
        </button>

        {/* Add comment input */}
        <div className="flex items-center gap-3 mt-1">
          <img src="https://i.pravatar.cc/150?img=99" alt="me" className="w-7 h-7 rounded-full object-cover" />
          <input 
            type="text" 
            placeholder="Add a comment..." 
            className="bg-transparent border-none outline-none text-14 flex-1 text-white placeholder-gray-500"
          />
          <button className="text-primary text-14 font-semibold opacity-50 hover:opacity-100 transition-opacity">Post</button>
        </div>
      </div>
    </motion.div>
  );
};

export default Feed;
