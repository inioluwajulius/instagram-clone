import React, { useState } from 'react';
import { Heart, MessageCircle, Send, MoreHorizontal, Music } from 'lucide-react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { motion } from 'framer-motion';

const Reels = () => {
  const reels = Array.from({ length: 5 }).map((_, i) => ({
    id: i,
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', // Example short video
    username: `creator_${i + 1}`,
    caption: `This is a sample reel caption #vibes #aesthetic ${i}`,
    music: `Original Audio - creator_${i + 1}`,
    likes: Math.floor(Math.random() * 100000),
    comments: Math.floor(Math.random() * 5000),
  }));

  return (
    <div className="flex min-h-screen bg-black text-white overflow-hidden font-sans">
      <Sidebar />

      <main className="flex-1 flex justify-center h-screen overflow-y-auto snap-y snap-mandatory hide-scrollbar relative">
        {reels.map((reel) => (
          <div key={reel.id} className="w-full max-w-[450px] h-[100dvh] snap-start relative flex items-center justify-center">
            
            {/* Reel Container */}
            <div className="relative w-full h-full md:h-[90dvh] md:rounded-3xl overflow-hidden bg-gray-900 border md:border-white/10 md:my-auto shadow-glass">
              
              {/* Video Element */}
              <video 
                src={reel.videoUrl} 
                className="w-full h-full object-cover"
                autoPlay 
                loop 
                muted 
                playsInline
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              {/* Header */}
              <div className="absolute top-6 left-6 text-2xl font-bold italic tracking-tighter">
                Reels
              </div>

              {/* Right Side Actions */}
              <div className="absolute bottom-20 right-4 flex flex-col items-center gap-6">
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="p-3 bg-black/40 backdrop-blur-md rounded-full group-hover:bg-white/20 transition-colors">
                    <Heart size={28} className="text-white" />
                  </div>
                  <span className="text-12 font-bold">{reel.likes}</span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="p-3 bg-black/40 backdrop-blur-md rounded-full group-hover:bg-white/20 transition-colors">
                    <MessageCircle size={28} className="text-white" />
                  </div>
                  <span className="text-12 font-bold">{reel.comments}</span>
                </div>
                <div className="flex flex-col items-center gap-1 group cursor-pointer">
                  <div className="p-3 bg-black/40 backdrop-blur-md rounded-full group-hover:bg-white/20 transition-colors">
                    <Send size={28} className="text-white" />
                  </div>
                </div>
                <div className="p-3 bg-black/40 backdrop-blur-md rounded-full cursor-pointer hover:bg-white/20 transition-colors mt-2">
                  <MoreHorizontal size={28} className="text-white" />
                </div>
                <div className="w-10 h-10 rounded-xl bg-gray-800 border-2 border-white flex items-center justify-center overflow-hidden animate-spin-slow mt-4">
                  <img src={`https://i.pravatar.cc/150?img=${reel.id + 20}`} alt="music" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-20 left-4 right-20">
                <div className="flex items-center gap-3 mb-3">
                  <img src={`https://i.pravatar.cc/150?img=${reel.id + 10}`} alt="avatar" className="w-10 h-10 rounded-full border border-white/20" />
                  <span className="font-bold text-14">{reel.username}</span>
                  <button className="px-3 py-1 bg-transparent border border-white rounded-lg text-12 font-bold hover:bg-white hover:text-black transition-colors">
                    Follow
                  </button>
                </div>
                <p className="text-14 mb-2 line-clamp-2">{reel.caption}</p>
                <div className="flex items-center gap-2 text-12 bg-white/20 backdrop-blur-md w-max px-3 py-1 rounded-full">
                  <Music size={12} />
                  <marquee scrollamount="3" className="w-32">{reel.music}</marquee>
                </div>
              </div>

            </div>
          </div>
        ))}
      </main>

      <BottomNav />
    </div>
  );
};

export default Reels;
