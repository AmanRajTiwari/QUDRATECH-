
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Bell,
  User,
  Settings,
  LogOut,
  Moon,
  Sun,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface TopNavigationProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const TopNavigation: React.FC<TopNavigationProps> = ({ isDarkMode, toggleDarkMode }) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 right-0 left-0 h-16 bg-white/10 backdrop-blur-xl border-b border-white/20 z-30 pl-64"
    >
      <div className="flex items-center justify-between h-full px-6">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-4">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-white/70" />
            )}
          </button>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200">
            <Bell className="w-5 h-5 text-white/70" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-200"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span className="text-white/90 font-medium">{user?.name}</span>
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-12 w-48 bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl shadow-xl"
              >
                <div className="p-2">
                  <button className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-200">
                    <User className="w-4 h-4 text-white/70" />
                    <span className="text-white/90">Profile</span>
                  </button>
                  <button className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-white/10 transition-all duration-200">
                    <Settings className="w-4 h-4 text-white/70" />
                    <span className="text-white/90">Settings</span>
                  </button>
                  <hr className="my-2 border-white/20" />
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-3 p-2 rounded-lg hover:bg-red-500/20 transition-all duration-200 text-red-300"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TopNavigation;
