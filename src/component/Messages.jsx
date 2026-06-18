import React, { useState } from 'react';
import { Edit, Phone, Video, Info, Smile, Image as ImageIcon, Heart } from 'lucide-react';
import Sidebar from './Sidebar';
import { motion } from 'framer-motion';

const Messages = () => {
  const [activeChat, setActiveChat] = useState(null);

  const inbox = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    username: `friend_${i + 1}`,
    avatar: `https://i.pravatar.cc/150?img=${i + 30}`,
    lastMessage: 'Sounds good! See you then.',
    time: '2h',
    unread: i < 3,
  }));

  const dummyMessages = [
    { id: 1, sender: 'them', text: 'Hey, are we still on for tomorrow?' },
    { id: 2, sender: 'me', text: 'Yes! Definitely. What time works best?' },
    { id: 3, sender: 'them', text: 'How about 2 PM?' },
    { id: 4, sender: 'me', text: 'Sounds good! See you then.' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-white overflow-hidden font-sans">
      <Sidebar />

      <main className="flex-1 flex overflow-hidden ml-[72px] md:ml-[244px]">
        {/* Inbox List */}
        <div className={`w-full md:w-[350px] border-r border-white/10 flex flex-col ${activeChat ? 'hidden md:flex' : 'flex'}`}>
          <div className="h-20 px-6 flex items-center justify-between border-b border-white/10 shrink-0 pt-4 md:pt-0">
            <h2 className="text-xl font-bold cursor-pointer">inioluwa.dev</h2>
            <Edit size={24} className="cursor-pointer hover:text-gray-300" />
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="px-6 py-4">
              <h3 className="font-bold mb-4 text-16">Messages</h3>
              <div className="flex flex-col gap-1">
                {inbox.map((chat) => (
                  <motion.div 
                    key={chat.id}
                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                    onClick={() => setActiveChat(chat)}
                    className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-colors ${activeChat?.id === chat.id ? 'bg-white/10' : ''}`}
                  >
                    <img src={chat.avatar} alt="avatar" className="w-14 h-14 rounded-full object-cover" />
                    <div className="flex-1 overflow-hidden">
                      <div className={`text-14 truncate ${chat.unread ? 'font-bold' : 'font-normal'}`}>{chat.username}</div>
                      <div className={`text-12 text-gray-500 truncate ${chat.unread ? 'font-bold text-white' : ''}`}>
                        {chat.lastMessage} • {chat.time}
                      </div>
                    </div>
                    {chat.unread && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className={`flex-1 flex-col relative ${!activeChat ? 'hidden md:flex' : 'flex'}`}>
          {!activeChat ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 border-2 border-white rounded-full flex items-center justify-center mb-4">
                <Send size={48} />
              </div>
              <h2 className="text-xl font-bold mb-2">Your Messages</h2>
              <p className="text-gray-500 mb-6">Send private photos and messages to a friend or group</p>
              <button className="bg-primary hover:bg-primary/90 text-white font-bold py-1.5 px-4 rounded-lg transition-colors">
                Send message
              </button>
            </div>
          ) : (
            <>
              {/* Chat Header */}
              <div className="h-20 px-6 flex items-center justify-between border-b border-white/10 shrink-0">
                <div className="flex items-center gap-3 cursor-pointer">
                  <button className="md:hidden mr-2" onClick={() => setActiveChat(null)}>←</button>
                  <img src={activeChat.avatar} alt="avatar" className="w-11 h-11 rounded-full object-cover" />
                  <span className="font-bold text-16">{activeChat.username}</span>
                </div>
                <div className="flex items-center gap-5">
                  <Phone size={24} className="cursor-pointer hover:text-gray-300" />
                  <Video size={24} className="cursor-pointer hover:text-gray-300" />
                  <Info size={24} className="cursor-pointer hover:text-gray-300" />
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
                <div className="flex flex-col items-center text-center mb-10">
                  <img src={activeChat.avatar} alt="avatar" className="w-24 h-24 rounded-full object-cover mb-4" />
                  <h3 className="font-bold text-20">{activeChat.username}</h3>
                  <p className="text-gray-500 text-14">Instagram</p>
                  <button className="mt-4 bg-white/10 hover:bg-white/20 text-white font-semibold py-1.5 px-4 rounded-lg transition-colors text-14">
                    View profile
                  </button>
                </div>

                {dummyMessages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-14 ${msg.sender === 'me' ? 'bg-primary text-white rounded-br-sm' : 'bg-white/10 text-white rounded-bl-sm'}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 shrink-0">
                <div className="border border-white/20 rounded-full flex items-center px-4 py-2 bg-transparent">
                  <Smile size={24} className="cursor-pointer text-gray-300 hover:text-white" />
                  <input 
                    type="text" 
                    placeholder="Message..." 
                    className="flex-1 bg-transparent border-none outline-none text-white px-4 text-14"
                  />
                  <div className="flex items-center gap-3">
                    <button className="text-primary font-bold hover:text-white transition-colors">Send</button>
                    <ImageIcon size={24} className="cursor-pointer text-gray-300 hover:text-white" />
                    <Heart size={24} className="cursor-pointer text-gray-300 hover:text-white" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

// Simple send icon component used in empty state
const Send = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

export default Messages;
