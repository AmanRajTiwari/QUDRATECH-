import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FaTasks, FaComments, FaUserCheck, FaChartBar, FaBullhorn, FaRocket, FaUsers, FaStar, FaPlay, FaCode, FaPalette, FaMobile } from 'react-icons/fa';
import { AiFillStar, AiOutlineArrowRight } from 'react-icons/ai';
import { BsLightning, BsShield, BsGraphUp } from 'react-icons/bs';
import type { IconType } from 'react-icons';
import { Link } from 'react-router-dom';
import { loadFull } from 'tsparticles';
import Particles from 'react-tsparticles';
import LandingNavbar from '../components/LandingNavbar';

const features: Array<{ icon: any; title: string; description: string }> = [
  {
    icon: FaTasks,
    title: 'Task Manager',
    description: 'Organize and track your team tasks efficiently in real-time.',
  },
  {
    icon: FaComments,
    title: 'Discussions',
    description: 'Collaborate seamlessly with threaded discussions and chat.',
  },
  {
    icon: FaUserCheck,
    title: 'Attendance',
    description: 'Monitor attendance and availability of your team members.',
  },
  {
    icon: FaChartBar,
    title: 'Reports',
    description: 'Generate insightful reports to track progress and performance.',
  },
  {
    icon: FaBullhorn,
    title: 'Announcements',
    description: 'Keep everyone informed with important announcements and updates.',
  },
];

const testimonials = [
  {
    avatar: 'https://i.pravatar.cc/64?img=1',
    name: 'Alice Johnson',
    feedback: 'QUDRATECH transformed how our team collaborates. The real-time updates are amazing!',
    rating: 5,
  },
  {
    avatar: 'https://i.pravatar.cc/64?img=2',
    name: 'Mark Thompson',
    feedback: 'The task manager and reports helped us boost productivity significantly.',
    rating: 4,
  },
  {
    avatar: 'https://i.pravatar.cc/64?img=3',
    name: 'Sophia Lee',
    feedback: 'Love the sleek design and smooth animations. Makes work enjoyable!',
    rating: 5,
  },
];

const pricingPlans = [
  {
    name: 'Starter',
    price: '$9',
    features: ['Basic Task Management', 'Limited Reports', 'Email Support'],
  },
  {
    name: 'Pro',
    price: '$29',
    features: ['All Starter Features', 'Advanced Reports', 'Priority Support', 'Unlimited Users'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Contact Us',
    features: ['Custom Solutions', 'Dedicated Support', 'Onboarding & Training'],
  },
];

const particleOptions = {
  fpsLimit: 60,
  particles: {
    number: {
      value: 50,
      density: { enable: true, area: 800 },
    },
    color: { value: '#8b5cf6' },
    shape: { type: 'circle' },
    opacity: { value: 0.3 },
    size: { value: 3 },
    move: { enable: true, speed: 1, direction: 'none' as const, outMode: 'bounce' as const },
    links: { enable: true, distance: 150, color: '#8b5cf6', opacity: 0.2, width: 1 },
  },
  interactivity: {
    events: { onHover: { enable: true, mode: 'repulse' }, resize: true },
    modes: { repulse: { distance: 100, duration: 0.4 } },
  },
  detectRetina: true,
};

const LandingPage: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const particlesInit = async (engine: any) => {
    await loadFull(engine);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-x-hidden font-['Inter','system-ui','-apple-system','sans-serif']">
      {/* Enhanced Particle Background */}
      <Particles className="absolute inset-0 -z-10" init={particlesInit} options={particleOptions} />

      {/* Mouse Follower */}
      <motion.div
        className="fixed w-96 h-96 bg-gradient-to-r from-cyan-400/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none -z-5"
        animate={{
          x: mousePosition.x - 192,
          y: mousePosition.y - 192,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 50 }}
      />

      {/* Landing Navbar */}
      <LandingNavbar />

      {/* Hero Section */}
      <motion.section
        id="home"
        className="relative flex flex-col items-center justify-center text-center py-32 px-6 pt-24 min-h-screen"
        style={{ y, opacity }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-purple-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-500/15 to-cyan-400/15 rounded-full blur-2xl"
            animate={{
              scale: [0.8, 1.3, 0.8],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 max-w-6xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 backdrop-blur-sm border border-cyan-400/30 rounded-full px-4 py-2 mb-8"
          >
            <span className="text-cyan-400 text-lg">⚡</span>
            <span className="text-sm font-medium text-cyan-300">Next-Gen Collaboration Platform</span>
          </motion.div>

          <motion.h1
            className="text-6xl md:text-8xl lg:text-9xl font-black gradient-text mb-8 leading-[0.9] tracking-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Work
            <motion.span
              className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              Smarter
            </motion.span>
            Together
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="max-w-3xl text-xl md:text-2xl text-gray-300 mb-12 mx-auto leading-relaxed font-light"
          >
            Transform your team's productivity with our all-in-one platform featuring
            <span className="text-cyan-400 font-semibold"> real-time collaboration</span>,
            <span className="text-purple-400 font-semibold"> intelligent task management</span>, and
            <span className="text-pink-400 font-semibold"> seamless communication</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group"
            >
              <Link
                to="/register"
                className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all duration-300 flex items-center gap-3 group-hover:shadow-neon"
              >
                <span className="text-2xl group-hover:animate-bounce">🚀</span>
                Start Free Trial
                <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
                className="glass-card hover:glass-card-hover px-10 py-5 rounded-2xl font-bold text-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 flex items-center gap-3 group"
              >
                <span className="text-purple-400 text-lg">▶️</span>
                Watch Demo
              </button>
            </motion.div>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-gray-400 text-sm font-medium">Trusted by 10,000+ teams worldwide</p>
            <div className="flex items-center gap-8 opacity-60">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/32?img=${i}`}
                    alt={`User ${i}`}
                    className="w-8 h-8 rounded-full border-2 border-slate-800"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="text-yellow-400 text-sm">⭐</span>
                ))}
                <span className="text-gray-300 text-sm ml-2">4.9/5 rating</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Powerful Features</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Everything your team needs to collaborate effectively and boost productivity
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative">
          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block">
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00f5ff" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path d="M0,50 Q250,25 500,50 T1000,50" stroke="url(#lineGradient)" strokeWidth="2" fill="none" className="animate-pulse" />
            <path d="M0,150 Q250,125 500,150 T1000,150" stroke="url(#lineGradient)" strokeWidth="1" fill="none" className="animate-pulse delay-300" />
            <path d="M0,250 Q250,225 500,250 T1000,250" stroke="url(#lineGradient)" strokeWidth="1" fill="none" className="animate-pulse delay-700" />
          </svg>

          {features.map(({ icon: IconComponent, title, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="glass-card-hover glass-card flex flex-col items-center p-6 rounded-3xl text-center shadow-glow relative group"
            >
              <div className="mb-4 p-3 rounded-2xl bg-gradient-to-r from-cyan-400/20 to-purple-500/20 group-hover:from-cyan-400/30 group-hover:to-purple-500/30 transition-all duration-300">
                <IconComponent className="text-3xl text-cyan-400 group-hover:text-purple-400 transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{description}</p>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-400/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black gradient-text mb-6">See It In Action</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Experience the power of real-time collaboration with our interactive dashboard preview
          </p>
        </motion.div>

        <div className="relative">
          {/* Browser Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="glass-card neon-border rounded-3xl p-8 shadow-neon max-w-6xl mx-auto"
          >
            {/* Browser Header */}
            <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-700/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="flex-1 bg-gray-800/50 rounded-lg px-4 py-2 text-center text-gray-400 text-sm">
                qdratech.com/dashboard
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 min-h-[600px] relative overflow-hidden">
              {/* Animated Background Elements */}
              <div className="absolute inset-0">
                <motion.div
                  className="absolute top-10 left-10 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-20 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-xl"
                  animate={{ scale: [1.5, 1, 1.5], opacity: [0.2, 0.6, 0.2] }}
                  transition={{ duration: 6, repeat: Infinity }}
                />
              </div>

              {/* Welcome Section */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8 p-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl border border-cyan-400/20"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Welcome back, John! 👋</h3>
                    <p className="text-gray-300">Here's what's happening with your team today</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold gradient-text">87%</div>
                    <div className="text-sm text-gray-400">Team Attendance</div>
                  </div>
                </div>
              </motion.div>

              {/* Stats Cards */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
              >
                {[
                  { label: 'Total Members', value: '120', icon: '👥', color: 'from-blue-500/20 to-cyan-500/20' },
                  { label: 'Active Tasks', value: '45', icon: '📋', color: 'from-green-500/20 to-emerald-500/20' },
                  { label: 'Completed', value: '28', icon: '✅', color: 'from-purple-500/20 to-pink-500/20' },
                  { label: 'Reports', value: '12', icon: '📊', color: 'from-orange-500/20 to-red-500/20' }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                    className={`bg-gradient-to-r ${stat.color} p-4 rounded-xl border border-white/10 backdrop-blur-sm`}
                  >
                    <div className="text-2xl mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-gray-300">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Charts and Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Chart */}
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50"
                >
                  <h4 className="text-lg font-semibold text-white mb-4">Attendance Trend</h4>
                  <div className="h-32 flex items-end justify-between gap-2">
                    {[65, 70, 85, 78, 92, 88, 87].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        transition={{ delay: 1 + i * 0.1, duration: 0.8 }}
                        className="bg-gradient-to-t from-cyan-500 to-purple-500 rounded-t flex-1 min-w-[20px] relative group"
                      >
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                          {height}%
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-gray-400">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </motion.div>

                {/* Activity Feed */}
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                  className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700/50"
                >
                  <h4 className="text-lg font-semibold text-white mb-4">Recent Activity</h4>
                  <div className="space-y-3">
                    {[
                      { icon: '💬', text: 'New discussion: Sprint Planning', time: '2h ago' },
                      { icon: '✅', text: 'Task completed: Database Optimization', time: '4h ago' },
                      { icon: '📢', text: 'Announcement: Team Meeting Tomorrow', time: '6h ago' },
                      { icon: '👤', text: 'Sarah joined the project', time: '1d ago' }
                    ].map((activity, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.2 + i * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-gray-700/30 rounded-lg hover:bg-gray-700/50 transition-colors"
                      >
                        <span className="text-lg">{activity.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm text-white">{activity.text}</p>
                          <p className="text-xs text-gray-400">{activity.time}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Floating Action Button */}
              <motion.button
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 1.5, type: "spring" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full shadow-lg shadow-cyan-500/30 flex items-center justify-center text-2xl hover:shadow-xl hover:shadow-cyan-400/40 transition-all duration-300"
              >
                ➕
              </motion.button>
            </div>
          </motion.div>

          {/* Feature Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              { icon: BsLightning, title: 'Lightning Fast', desc: 'Real-time updates and instant collaboration' },
              { icon: BsShield, title: 'Secure & Private', desc: 'Enterprise-grade security and data protection' },
              { icon: BsGraphUp, title: 'Smart Analytics', desc: 'AI-powered insights and performance metrics' }
            ].map(({ icon: Icon, title, desc }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="text-center p-6 glass-card rounded-2xl"
              >
                <Icon className="text-4xl text-cyan-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-300 text-sm">{desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">What Our Users Say</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Join thousands of teams who have transformed their workflow with QUDRATECH
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ avatar, name, feedback, rating }, index) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, y: -8 }}
              className="glass-card-hover glass-card p-8 rounded-3xl shadow-glow flex flex-col text-center relative group"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-4 text-cyan-400/30 text-4xl">"</div>

              <img
                src={avatar}
                alt={name}
                className="w-20 h-20 rounded-full mb-6 border-3 border-gradient-to-r from-cyan-400 to-purple-500 mx-auto"
              />

              <p className="italic text-gray-300 mb-6 leading-relaxed">"{feedback}"</p>

              <div className="flex justify-center space-x-1 mb-4">
                {[...Array(rating)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2 + i * 0.1 }}
                  >
                    <span className="text-yellow-400 text-lg">⭐</span>
                  </motion.div>
                ))}
              </div>

              <h4 className="text-xl font-semibold text-white">{name}</h4>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-400/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div className="glass-card p-6 rounded-2xl">
            <div className="text-4xl font-bold gradient-text mb-2">10K+</div>
            <div className="text-gray-300">Active Teams</div>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <div className="text-4xl font-bold gradient-text mb-2">99.9%</div>
            <div className="text-gray-300">Uptime</div>
          </div>
          <div className="glass-card p-6 rounded-2xl">
            <div className="text-4xl font-bold gradient-text mb-2">24/7</div>
            <div className="text-gray-300">Support</div>
          </div>
        </motion.div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text">Pricing Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map(({ name, price, features, highlighted }) => (
            <motion.div
              key={name}
              className={`glass-card p-6 rounded-3xl shadow-glow flex flex-col items-center text-center ${highlighted ? 'neon-border shadow-neon scale-105' : ''}`}
              whileHover={{ scale: 1.07, y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <h3 className="text-2xl font-bold mb-4">{name}</h3>
              <p className="text-4xl font-extrabold mb-6">
                {price}
                {price !== 'Contact Us' && <span className="text-lg font-normal">/mo</span>}
              </p>
              <ul className="mb-6 space-y-2 text-gray-300">
                {features.map((feature, idx) => (
                  <li key={idx}>• {feature}</li>
                ))}
              </ul>
              <button className={`btn-primary ${highlighted ? 'glow-purple' : ''} px-8 py-3 rounded-xl font-semibold text-lg shadow-neon`}>
                {highlighted ? 'Get Started' : 'Choose Plan'}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-900 bg-opacity-50 text-gray-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <nav className="flex space-x-6 text-sm">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#blog" className="hover:text-white transition-colors">Blog</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </nav>
          <div className="flex space-x-4 text-xl">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:glow-purple transition-shadow">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M23.954 4.569c-.885.389-1.83.654-2.825.775 1.014-.611 1.794-1.574 2.163-2.724-.949.564-2.005.974-3.127 1.195-.897-.959-2.178-1.559-3.594-1.559-2.723 0-4.928 2.206-4.928 4.928 0 .39.045.765.127 1.124-4.094-.205-7.725-2.165-10.158-5.144-.424.729-.666 1.577-.666 2.476 0 1.708.87 3.216 2.188 4.099-.807-.026-1.566-.247-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.317 0-.626-.03-.927-.086.627 1.956 2.444 3.379 4.6 3.419-1.68 1.318-3.809 2.105-6.102 2.105-.396 0-.787-.023-1.17-.067 2.179 1.397 4.768 2.213 7.557 2.213 9.054 0 14-7.496 14-13.986 0-.21 0-.423-.015-.633.962-.695 1.8-1.562 2.46-2.549z"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:glow-purple transition-shadow">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.672c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.466.099 2.797.143v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.312h3.59l-.467 3.622h-3.123v9.293h6.116c.732 0 1.324-.592 1.324-1.324v-21.35c0-.733-.592-1.325-1.324-1.325z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:glow-purple transition-shadow">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.025-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667h-3.554v-11.5h3.414v1.571h.049c.476-.9 1.637-1.852 3.37-1.852 3.602 0 4.268 2.37 4.268 5.455v6.326zm-14.693-13.04c-1.144 0-2.07-.927-2.07-2.07 0-1.144.926-2.07 2.07-2.07 1.144 0 2.07.926 2.07 2.07 0 1.143-.926 2.07-2.07 2.07zm1.777 13.04h-3.554v-11.5h3.554v11.5zm16.469-20.452h-22.451c-.828 0-1.5.672-1.5 1.5v22.451c0 .828.672 1.5 1.5 1.5h22.451c.828 0 1.5-.672 1.5-1.5v-22.451c0-.828-.672-1.5-1.5-1.5z"/></svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
