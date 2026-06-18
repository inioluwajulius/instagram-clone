import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabase';

const Explore = () => {
  const [explorePosts, setExplorePosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchExplorePosts();
  }, []);

  const fetchExplorePosts = async () => {
    try {
      // Fetch random posts (using a simple order by created_at for now as random ordering in Supabase requires a custom SQL function)
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          likes (count),
          comments (count)
        `)
        .order('created_at', { ascending: false })
        .limit(30);

      if (error) throw error;
      setExplorePosts(data || []);
    } catch (error) {
      console.error('Error fetching explore posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-white overflow-hidden font-sans relative">
      <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <Sidebar />

      <main className="flex-1 flex flex-col relative h-screen overflow-y-auto custom-scrollbar md:px-10 pb-24 md:pb-0">
        <div className="w-full max-w-[900px] mx-auto pt-6 px-4 md:px-0">
          
          {/* Search Bar */}
          <div className="mb-6 relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="text-gray-400" size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Search" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {/* Masonry Grid */}
          {loading ? (
            <div className="text-center mt-10 text-gray-500">Loading explore...</div>
          ) : explorePosts.length === 0 ? (
            <div className="text-center mt-20 text-gray-400">No posts to explore yet.</div>
          ) : (
            <div className="columns-2 md:columns-3 gap-4 space-y-4">
              {explorePosts.map((post) => (
                <motion.div 
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative group cursor-pointer overflow-hidden rounded-2xl break-inside-avoid shadow-glass border border-white/10"
                >
                  <img src={post.image_url} alt="explore content" className="w-full h-auto object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                    <div className="flex items-center gap-2 font-bold">
                      <span>❤️</span> {post.likes?.[0]?.count || 0}
                    </div>
                    <div className="flex items-center gap-2 font-bold">
                      <span>💬</span> {post.comments?.[0]?.count || 0}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Explore;
