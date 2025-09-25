
import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const WelcomeCard: React.FC = () => {
  const { user } = useAuth();
  const currentHour = new Date().getHours();
  
  const getGreeting = () => {
    if (currentHour < 12) return 'Good morning';
    if (currentHour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-purple-400/30"
    >
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">
            {getGreeting()}, {user?.name}
          </h2>
          <p className="text-purple-200">Ready to dive into your tasks?</p>
        </div>
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center">
          <span className="text-white font-bold text-xl">
            {user?.name?.charAt(0).toUpperCase() || '?'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default WelcomeCard;
