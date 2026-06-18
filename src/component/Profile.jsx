import React, { useState, useEffect } from 'react';
import { Settings, Grid, Bookmark, PlaySquare, ChevronDown } from 'lucide-react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('POSTS');
  const [userPosts, setUserPosts] = useState([]);
  const [profileData, setProfileData] = useState({
    username: user?.user_metadata?.username || 'user',
    fullName: user?.user_metadata?.full_name || 'User',
    bio: '',
    link: '',
    postsCount: 0,
    followers: 0,
    following: 0,
    avatar: 'https://i.pravatar.cc/150?img=99',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchProfileData();
      fetchUserPosts();
    }
  }, [user]);

  const fetchProfileData = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (data) {
        setProfileData(prev => ({
          ...prev,
          username: data.username || prev.username,
          fullName: data.full_name || prev.fullName,
          bio: data.bio || prev.bio,
          avatar: data.avatar_url || prev.avatar
        }));
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  const fetchUserPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      setUserPosts(data || []);
      setProfileData(prev => ({ ...prev, postsCount: data?.length || 0 }));
    } catch (error) {
      console.error('Error fetching user posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-white overflow-hidden font-sans relative">
      {/* Background glow */}
      <div className="fixed top-[10%] left-[20%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
      
      <Sidebar />

      <main className="flex-1 flex flex-col relative h-screen overflow-y-auto custom-scrollbar pb-24 md:pb-0">
        <div className="w-full max-w-[935px] mx-auto px-4 md:px-5 pt-8">
          
          {/* Mobile Header */}
          <div className="md:hidden flex items-center justify-between mb-6">
            <div className="flex items-center gap-1 font-bold text-xl">
              {profileData.username} <ChevronDown size={20} />
            </div>
            <Settings size={24} />
          </div>

          {/* Profile Header */}
          <div className="flex flex-col md:flex-row gap-8 mb-10">
            {/* Avatar */}
            <div className="flex-shrink-0 flex justify-center md:justify-start md:w-[290px] md:pl-10">
              <div className="w-20 h-20 md:w-36 md:h-36 rounded-full bg-insta-gradient p-[3px]">
                <img src={profileData.avatar} alt="Profile" className="w-full h-full rounded-full object-cover border-4 border-background" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <h1 className="text-xl md:text-xl font-normal">{profileData.username}</h1>
                <div className="flex items-center gap-2">
                  <button className="bg-white/10 hover:bg-white/20 transition-colors px-4 py-1.5 rounded-lg font-semibold text-14">
                    Edit profile
                  </button>
                  <button className="bg-white/10 hover:bg-white/20 transition-colors px-4 py-1.5 rounded-lg font-semibold text-14">
                    View archive
                  </button>
                  <button className="hidden md:block p-1.5 hover:bg-white/10 rounded-full transition-colors">
                    <Settings size={24} />
                  </button>
                </div>
              </div>

              {/* Stats Desktop */}
              <div className="hidden md:flex items-center gap-10 text-16">
                <div><span className="font-bold">{profileData.postsCount}</span> posts</div>
                <div className="cursor-pointer"><span className="font-bold">{profileData.followers}</span> followers</div>
                <div className="cursor-pointer"><span className="font-bold">{profileData.following}</span> following</div>
              </div>

              {/* Bio */}
              <div className="text-14">
                <div className="font-bold">{profileData.fullName}</div>
                <div className="whitespace-pre-line">{profileData.bio}</div>
                <a href={`https://${profileData.link}`} className="text-primary font-bold hover:underline" target="_blank" rel="noreferrer">
                  {profileData.link}
                </a>
              </div>
            </div>
          </div>

          {/* Stats Mobile */}
          <div className="md:hidden flex justify-around border-t border-white/10 py-3 text-center text-14">
            <div><div className="font-bold">{profileData.postsCount}</div><div className="text-gray-400">posts</div></div>
            <div><div className="font-bold">{profileData.followers}</div><div className="text-gray-400">followers</div></div>
            <div><div className="font-bold">{profileData.following}</div><div className="text-gray-400">following</div></div>
          </div>

          {/* Tabs */}
          <div className="flex items-center justify-center border-t border-white/10 mt-6 md:mt-0">
            <button 
              onClick={() => setActiveTab('POSTS')}
              className={`flex items-center gap-2 px-8 py-4 text-12 font-bold tracking-widest transition-colors ${activeTab === 'POSTS' ? 'border-t border-white text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <Grid size={16} /> POSTS
            </button>
            <button 
              onClick={() => setActiveTab('REELS')}
              className={`flex items-center gap-2 px-8 py-4 text-12 font-bold tracking-widest transition-colors ${activeTab === 'REELS' ? 'border-t border-white text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <PlaySquare size={16} /> REELS
            </button>
            <button 
              onClick={() => setActiveTab('SAVED')}
              className={`flex items-center gap-2 px-8 py-4 text-12 font-bold tracking-widest transition-colors ${activeTab === 'SAVED' ? 'border-t border-white text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <Bookmark size={16} /> SAVED
            </button>
          </div>

          {/* Posts Grid */}
          <div className="grid grid-cols-3 gap-1 md:gap-4 mt-2">
            {loading ? (
               <div className="col-span-3 text-center text-gray-500 py-10">Loading posts...</div>
            ) : userPosts.length === 0 ? (
               <div className="col-span-3 text-center text-gray-400 py-20">No posts yet.</div>
            ) : (
              userPosts.map((post) => (
                <motion.div 
                  key={post.id}
                  whileHover={{ opacity: 0.8 }}
                  className="aspect-square bg-white/5 cursor-pointer overflow-hidden rounded-sm md:rounded-xl relative group"
                >
                  <img src={post.image_url} alt="post" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </motion.div>
              ))
            )}
          </div>

        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Profile;
