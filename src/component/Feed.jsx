import React, { useState, useEffect } from "react";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select(`
          *,
          profiles:user_id (username, avatar_url)
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center mt-10 text-gray-500">Loading feed...</div>;
  }

  if (posts.length === 0) {
    return (
      <div className="text-center mt-20 text-gray-400">
        <h2 className="text-2xl font-bold mb-2 text-white">No posts yet!</h2>
        <p>Be the first to create a post by clicking the + button.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 pb-20 w-full max-w-[470px] mx-auto">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
};

const PostCard = ({ post }) => {
  const { user } = useAuth();
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(0);

  useEffect(() => {
    checkLikeStatus();
    fetchLikesCount();
  }, [post.id, user]);

  const checkLikeStatus = async () => {
    if (!user) return;
    const { data } = await supabase
      .from('likes')
      .select('id')
      .eq('post_id', post.id)
      .eq('user_id', user.id)
      .single();
    if (data) setLiked(true);
  };

  const fetchLikesCount = async () => {
    const { count } = await supabase
      .from('likes')
      .select('id', { count: 'exact' })
      .eq('post_id', post.id);
    setLikesCount(count || 0);
  };

  const toggleLike = async () => {
    if (!user) return;
    
    if (liked) {
      setLiked(false);
      setLikesCount(prev => prev - 1);
      await supabase.from('likes').delete().eq('post_id', post.id).eq('user_id', user.id);
    } else {
      setLiked(true);
      setLikesCount(prev => prev + 1);
      await supabase.from('likes').insert({ post_id: post.id, user_id: user.id });
    }
  };

  // Format time relative
  const timeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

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
            <img src={post.profiles?.avatar_url || 'https://i.pravatar.cc/150?img=99'} alt="avatar" className="w-full h-full rounded-full border-2 border-background object-cover" />
          </div>
          <div>
            <span className="font-semibold text-14 group-hover:text-primary transition-colors">{post.profiles?.username || 'Unknown'}</span>
            <p className="text-12 text-gray-500">{timeAgo(post.created_at)}</p>
          </div>
        </div>
        <button className="text-gray-400 hover:text-white transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post image */}
      <div 
        className="w-full aspect-square bg-surfaceLight relative overflow-hidden group cursor-pointer"
        onDoubleClick={!liked ? toggleLike : undefined}
      >
        <img src={post.image_url} alt="post content" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        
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
              onClick={toggleLike}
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
          {likesCount} {likesCount === 1 ? 'like' : 'likes'}
        </p>

        {/* Caption */}
        <div className="text-14 leading-relaxed">
          <span className="font-bold mr-2 cursor-pointer hover:underline">{post.profiles?.username || 'Unknown'}</span>
          <span className="text-gray-300">{post.caption}</span>
        </div>

        {/* Comments link */}
        <button className="text-14 text-gray-500 text-left hover:text-gray-400 transition-colors">
          View all comments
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
