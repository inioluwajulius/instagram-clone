import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Image as ImageIcon } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const CreatePostModal = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleShare = async () => {
    if (!file || !user) return;
    setLoading(true);

    try {
      // In a real scenario, you'd upload the file to Supabase Storage here.
      // const fileExt = file.name.split('.').pop();
      // const fileName = `${Math.random()}.${fileExt}`;
      // const filePath = `${user.id}/${fileName}`;
      // await supabase.storage.from('post-media').upload(filePath, file);
      
      // Then insert into the posts table
      // await supabase.from('posts').insert({
      //   user_id: user.id,
      //   image_url: `dummy_url`,
      //   caption: caption
      // });

      // Simulating a network request for now
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setFile(null);
      setCaption('');
      onClose();
    } catch (error) {
      console.error('Error sharing post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
        
        <button onClick={onClose} className="absolute top-4 right-4 text-white hover:text-gray-300">
          <X size={32} />
        </button>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-gray-900 border border-white/10 rounded-2xl w-full max-w-4xl max-h-[80vh] flex flex-col overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 shrink-0">
            <div className="w-10" />
            <h2 className="text-16 font-bold text-white">Create new post</h2>
            <div className="w-10 flex justify-end">
              {file && (
                <button 
                  onClick={handleShare}
                  disabled={loading}
                  className="text-primary font-bold hover:text-white transition-colors"
                >
                  {loading ? 'Sharing...' : 'Share'}
                </button>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Image Preview / Upload Area */}
            <div className="flex-1 bg-black flex items-center justify-center border-r border-white/10 relative min-h-[300px]">
              {!file ? (
                <div className="flex flex-col items-center p-6 text-center">
                  <ImageIcon size={64} className="text-white mb-4" />
                  <h3 className="text-2xl text-white mb-4">Drag photos and videos here</h3>
                  <input 
                    type="file" 
                    id="file-upload" 
                    className="hidden" 
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                  />
                  <label 
                    htmlFor="file-upload" 
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg cursor-pointer transition-colors"
                  >
                    Select from computer
                  </label>
                </div>
              ) : (
                <img 
                  src={URL.createObjectURL(file)} 
                  alt="preview" 
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            {/* Caption Area (only visible when file is selected) */}
            {file && (
              <div className="w-full md:w-[340px] bg-gray-900 flex flex-col">
                <div className="p-4 flex items-center gap-3">
                  <img src="https://i.pravatar.cc/150?img=99" alt="avatar" className="w-8 h-8 rounded-full object-cover" />
                  <span className="font-bold text-white text-14">inioluwa.dev</span>
                </div>
                <textarea 
                  placeholder="Write a caption..."
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  className="w-full h-40 bg-transparent border-none outline-none text-white p-4 resize-none placeholder-gray-500 custom-scrollbar"
                />
              </div>
            )}
            
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CreatePostModal;
