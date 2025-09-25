import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  Home,
  CheckSquare,
  MessageCircle,
  Calendar,
  BarChart2,
  Megaphone,
  Search,
  Sun,
  Moon,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronDown,
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Discussions', href: '/discussions', icon: MessageCircle },
  { name: 'Attendance', href: '/attendance', icon: Calendar },
  { name: 'Reports', href: '/reports', icon: BarChart2 },
  { name: 'Announcements', href: '/announcements', icon: Megaphone },
];

const TopNavBar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 w-full z-[1000] backdrop-blur-[20px] border-b shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
      style={{ background: "var(--bg-glass)", borderColor: "var(--glass-border)", height: '42px' }}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-1 sm:px-2 lg:px-3 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo */}
          <div className="flex items-center">
              <Link
              to="/dashboard"
              className="flex items-center gap-2"
              aria-label="QUDRATECH Dashboard Home"
            >
              <svg className="logo-icon w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
              <span className="logo-text text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent select-none">
                QUDRATECH
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden sm:flex flex-1 justify-center max-w-3xl gap-1" role="menubar">
            {navigation.map(({ name, href, icon: IconComponent }) => {
              const isActive = location.pathname === href;
              return (
                <motion.div
                  key={name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative"
                  role="none"
                >
                  <Link
                    to={href}
                    className={`relative flex items-center space-x-1 px-2 py-1 rounded-xl text-[12px] font-bold transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 via-purple-700 to-pink-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.6)] transform scale-105'
                        : 'text-white/80 hover:text-white hover:bg-[rgba(99,102,241,0.1)] backdrop-blur-sm'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    role="menuitem"
                    tabIndex={0}
                  >
                    <IconComponent
                      className={`w-4 h-4 transition-all duration-300 ${
                        isActive ? 'animate-pulse' : 'group-hover:rotate-12'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="relative z-10 select-none">{name}</span>
                    {isActive && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-purple-500/30 rounded-xl blur-lg pointer-events-none"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-xl animate-pulse pointer-events-none"></div>
                      </>
                    )}
                  </Link>
                  {isActive && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-bounce pointer-events-none"></div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-1 min-w-0 flex-shrink-0">
            {/* Enhanced Search Bar - Hidden on small screens */}
            <div
              className="hidden lg:flex items-center bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] border border-[rgba(255,255,255,0.1)] rounded-2xl px-2 py-1 max-w-[120px] w-full hover:bg-[rgba(255,255,255,0.1)] transition-all duration-300 group relative"
              role="search"
              aria-label="Site search"
            >
              <Search
                className="w-3 h-3 text-white/60 group-hover:text-white/80 transition-colors duration-300 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent flex-1 text-white placeholder-white/60 focus:outline-none ml-1 text-[11px]"
                aria-label="Search input"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>

            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-1 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.1)] text-white transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/40 group"
              title="Notifications"
              aria-label="Notifications"
              aria-haspopup="true"
            >
              <Bell className="w-3 h-3 group-hover:animate-bounce" aria-hidden="true" />
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-pulse pointer-events-none"></span>
              <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-ping opacity-75 pointer-events-none"></span>
            </motion.button>

            {/* Settings */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              className="p-1 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.1)] text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40"
              title="Settings"
              aria-label="Settings"
            >
              <Settings className="w-3 h-3" aria-hidden="true" />
            </motion.button>

            {/* Theme Toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              aria-pressed={theme === 'dark'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
              )}
            </motion.button>

            {/* Enhanced User Profile Dropdown */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-1 p-1 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.1)] text-white transition-all duration-300 hover:shadow-lg hover:shadow-green-500/40 group min-w-0"
                aria-haspopup="true"
                aria-expanded={userDropdownOpen}
                aria-label="User menu"
              >
                <div className="relative">
                  <div className="w-5 h-5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-[10px] shadow-lg">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-green-500 rounded-full border border-black/50 animate-pulse pointer-events-none"></div>
                </div>
                <div className="hidden xl:block text-left min-w-0">
                  <p className="text-[10px] font-semibold text-white truncate max-w-16">{user?.name}</p>
                  <p className="text-[8px] text-white/60 capitalize">{user?.role}</p>
                </div>
                <ChevronDown className={`w-2 h-2 transition-transform duration-300 ${userDropdownOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </motion.button>

              {userDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-56 bg-black/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl py-2 z-50"
                  role="menu"
                  aria-label="User menu"
                >
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-white font-bold text-sm">{user?.name}</p>
                    <p className="text-white/60 text-xs capitalize">{user?.role}</p>
                    <p className="text-white/40 text-xs mt-1">Online</p>
                  </div>
                  <div className="py-1" role="none">
                    <Link
                      to="/profile"
                      className="flex items-center space-x-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 group"
                      onClick={() => setUserDropdownOpen(false)}
                      role="menuitem"
                    >
                      <User className="w-4 h-4 group-hover:scale-110 transition-transform" aria-hidden="true" />
                      <span>Profile</span>
                    </Link>
                    <Link
                      to="/settings"
                      className="flex items-center space-x-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200 group"
                      onClick={() => setUserDropdownOpen(false)}
                      role="menuitem"
                    >
                      <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" aria-hidden="true" />
                      <span>Settings</span>
                    </Link>
                  </div>
                  <div className="border-t border-white/10 pt-1">
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-3 w-full text-left px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 group"
                      role="menuitem"
                    >
                      <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-xl bg-[rgba(255,255,255,0.05)] backdrop-blur-[10px] border border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.1)] text-white transition-all duration-300"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/10 bg-black/30 backdrop-blur-lg"
            role="menu"
            aria-label="Mobile navigation"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map(({ name, href, icon: IconComponent }) => {
                const isActive = location.pathname === href;
                return (
                  <Link
                    key={name}
                    to={href}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-base font-semibold transition-all duration-200 hover:bg-primary-500/20 hover:text-primary-300 ${
                      isActive ? 'text-primary-300 bg-primary-500/20' : 'text-white/70 hover:text-white'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                    role="menuitem"
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                    <span>{name}</span>
                  </Link>
                );
              })}
            </div>
            {/* Mobile Search */}
            <div className="px-2 pb-3">
              <div className="relative" role="search" aria-label="Mobile search">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  aria-label="Mobile search input"
                />
                <Search className="absolute right-3 top-2.5 h-5 w-5 text-white/50" aria-hidden="true" />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default TopNavBar;
