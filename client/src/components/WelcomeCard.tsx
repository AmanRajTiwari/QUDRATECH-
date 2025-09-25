import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Sun, Cloud, CloudRain, Snowflake, Zap } from 'lucide-react';

interface WelcomeCardProps {
  username: string;
}

const WelcomeCard: React.FC<WelcomeCardProps> = ({ username }) => {
  const { user } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState('');
  const [weatherIcon, setWeatherIcon] = useState<React.ReactNode>(<Sun className="w-6 h-6" />);

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Set greeting and weather based on time
  useEffect(() => {
    const hour = currentTime.getHours();
    if (hour < 12) {
      setGreeting('Good Morning');
      setWeatherIcon(<Sun className="w-6 h-6 text-yellow-400" />);
    } else if (hour < 17) {
      setGreeting('Good Afternoon');
      setWeatherIcon(<Cloud className="w-6 h-6 text-blue-400" />);
    } else {
      setGreeting('Good Evening');
      setWeatherIcon(<CloudRain className="w-6 h-6 text-indigo-400" />);
    }
  }, [currentTime]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/90 via-purple-900/80 to-slate-900/90 backdrop-blur-2xl border border-white/10 shadow-2xl"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-blue-500/10 animate-pulse"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -40, -20],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-8 md:p-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          {/* Main Content */}
          <div className="flex-1">
            <motion.div
              className="flex items-center gap-3 mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10">
                {weatherIcon}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
                  {greeting}, {username}! 👋
                </h1>
                <p className="text-white/70 text-sm md:text-base">
                  Here's your team performance overview
                </p>
              </div>
            </motion.div>

            {/* Stats Summary */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-cyan-400">120</div>
                <div className="text-xs text-white/60 uppercase tracking-wide">Team Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">87%</div>
                <div className="text-xs text-white/60 uppercase tracking-wide">Attendance</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">45</div>
                <div className="text-xs text-white/60 uppercase tracking-wide">Active Tasks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">12</div>
                <div className="text-xs text-white/60 uppercase tracking-wide">Reports</div>
              </div>
            </motion.div>
          </div>

          {/* Right Side - Date/Time & Quick Actions */}
          <motion.div
            className="lg:w-80"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {/* Date & Time Card */}
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-white mb-2">
                  {formatTime(currentTime)}
                </div>
                <div className="text-sm text-white/70 mb-4">
                  {formatDate(currentTime)}
                </div>
                <div className="flex items-center justify-center gap-2 text-white/60">
                  {weatherIcon}
                  <span className="text-sm">72°F • Sunny</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-300 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  <Zap className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-xs font-semibold">Quick Task</div>
                </div>
              </motion.button>

              <motion.button
                className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-white/10 hover:border-purple-400/50 transition-all duration-300 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="text-purple-400 group-hover:text-purple-300 transition-colors">
                  <Cloud className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-xs font-semibold">New Report</div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Accent Line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-blue-500 rounded-b-3xl"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </motion.div>
  );
};

export default WelcomeCard;
