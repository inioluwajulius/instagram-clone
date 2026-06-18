import React from 'react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import { motion } from 'framer-motion';

const Notifications = () => {
  const notifications = [
    { id: 1, type: 'follow', user: 'janedoe', time: '2h', avatar: 'https://i.pravatar.cc/150?img=12' },
    { id: 2, type: 'like', user: 'johndoe', time: '3h', post: 'https://picsum.photos/100', avatar: 'https://i.pravatar.cc/150?img=15' },
    { id: 3, type: 'comment', user: 'techbro', time: '5h', text: 'This looks amazing! 🔥', post: 'https://picsum.photos/101', avatar: 'https://i.pravatar.cc/150?img=20' },
    { id: 4, type: 'like', user: 'nadine.design', time: '1d', post: 'https://picsum.photos/102', avatar: 'https://i.pravatar.cc/150?img=5' },
  ];

  return (
    <div className="flex min-h-screen bg-background text-white overflow-hidden font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col relative h-screen overflow-y-auto custom-scrollbar md:px-10 pb-24 md:pb-0">
        <div className="w-full max-w-[600px] mx-auto pt-8 px-4 md:px-0">
          
          <h2 className="text-2xl font-bold mb-6">Notifications</h2>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h3 className="font-bold text-16">Today</h3>
              {notifications.slice(0, 3).map((notif) => (
                <NotificationItem key={notif.id} notif={notif} />
              ))}
            </div>

            <div className="flex flex-col gap-4 border-t border-white/10 pt-6">
              <h3 className="font-bold text-16">Earlier</h3>
              {notifications.slice(3).map((notif) => (
                <NotificationItem key={notif.id} notif={notif} />
              ))}
            </div>
          </div>

        </div>
      </main>

      <BottomNav />
    </div>
  );
};

const NotificationItem = ({ notif }) => {
  return (
    <motion.div 
      whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
      className="flex items-center justify-between p-2 -mx-2 rounded-xl transition-colors cursor-pointer"
    >
      <div className="flex items-center gap-3">
        <img src={notif.avatar} alt="avatar" className="w-11 h-11 rounded-full object-cover" />
        <div className="text-14">
          <span className="font-bold mr-1">{notif.user}</span>
          {notif.type === 'follow' && <span>started following you.</span>}
          {notif.type === 'like' && <span>liked your post.</span>}
          {notif.type === 'comment' && <span>commented: {notif.text}</span>}
          <span className="text-gray-500 ml-1">{notif.time}</span>
        </div>
      </div>

      {notif.type === 'follow' ? (
        <button className="bg-primary hover:bg-primary/90 text-white font-bold py-1.5 px-4 rounded-lg transition-colors text-14">
          Follow
        </button>
      ) : (
        <img src={notif.post} alt="post" className="w-11 h-11 rounded-sm object-cover" />
      )}
    </motion.div>
  );
};

export default Notifications;
