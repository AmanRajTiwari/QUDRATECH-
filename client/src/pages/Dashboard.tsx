import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import WelcomeCard from '../components/WelcomeCard';
import StatsCards from '../components/StatsCards';
import ChartsSection from '../components/ChartsSection';
import ActivityFeed from '../components/ActivityFeed';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading state
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const username = user?.name || 'User';

  const attendanceData = [
    { date: '2023-09-01', attendance: 90 },
    { date: '2023-09-02', attendance: 85 },
    { date: '2023-09-03', attendance: 88 },
    { date: '2023-09-04', attendance: 92 },
    { date: '2023-09-05', attendance: 87 },
    { date: '2023-09-06', attendance: 91 },
    { date: '2023-09-07', attendance: 89 },
  ];

  const taskDistribution = [
    { name: 'Completed', value: 40, color: '#10b981' },
    { name: 'In Progress', value: 30, color: '#f59e0b' },
    { name: 'Pending', value: 20, color: '#ef4444' },
    { name: 'Overdue', value: 10, color: '#6b7280' },
  ];

  const activities = [
    { id: '1', type: 'discussion' as const, title: 'New project kickoff', date: 'Sep 15', time: '2 hours ago' },
    { id: '2', type: 'announcement' as const, title: 'Office closed on Friday', date: 'Sep 14', time: '1 day ago' },
    { id: '3', type: 'discussion' as const, title: 'Sprint planning meeting', date: 'Sep 13', time: '2 days ago' },
    { id: '4', type: 'task' as const, title: 'Database optimization completed', date: 'Sep 12', time: '3 days ago' },
    { id: '5', type: 'announcement' as const, title: 'New team member joined', date: 'Sep 11', time: '4 days ago' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen animated-bg relative overflow-hidden">
        {/* Animated Particles Background */}
        <div className="particles"></div>

        {/* Floating Geometric Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-lg"
            animate={{
              x: [0, -25, 0],
              y: [0, 15, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
          <motion.div
            className="absolute bottom-32 left-1/4 w-20 h-20 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-md"
            animate={{
              x: [0, 20, 0],
              y: [0, -10, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        <div className="dashboard-grid relative z-10">
          {/* Loading Skeletons */}
          <motion.div
            className="col-span-full glass-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="skeleton h-32 rounded-xl mb-4"></div>
            <div className="skeleton h-8 rounded-lg w-1/3"></div>
          </motion.div>

          <motion.div
            className="col-span-full md:col-span-2 lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="glass-card">
                <div className="skeleton h-20 rounded-xl mb-4"></div>
                <div className="skeleton h-6 rounded-lg w-2/3"></div>
              </div>
            ))}
          </motion.div>

          <motion.div
            className="col-span-full md:col-span-1 lg:col-span-2 glass-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="skeleton h-64 rounded-xl"></div>
          </motion.div>

          <motion.div
            className="col-span-full md:col-span-1 lg:col-span-2 glass-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div className="skeleton h-64 rounded-xl"></div>
          </motion.div>

          <motion.div
            className="col-span-full md:col-span-1 lg:col-span-2 glass-card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <div className="skeleton h-48 rounded-xl"></div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-bg relative overflow-hidden">
      {/* Animated Particles Background */}
      <div className="particles"></div>

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-xl"
          animate={{
            x: [0, 30, 0],
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-lg"
          animate={{
            x: [0, -25, 0],
            y: [0, 15, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div
          className="absolute bottom-32 left-1/4 w-20 h-20 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-md"
          animate={{
            x: [0, 20, 0],
            y: [0, -10, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid relative z-10">
        {/* Welcome Section - Full Width */}
        <motion.div
          className="col-span-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <WelcomeCard username={username} />
        </motion.div>

        {/* Stats Cards - Responsive Grid */}
        <motion.div
          className="col-span-full md:col-span-2 lg:col-span-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <StatsCards
            totalMembers={120}
            attendancePercent={87}
            activeTasks={45}
            reportsCount={12}
          />
        </motion.div>

        {/* Charts Section - Side by Side on Large Screens */}
        <motion.div
          className="col-span-full md:col-span-1 lg:col-span-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        >
          <ChartsSection attendanceData={attendanceData} taskDistribution={taskDistribution} />
        </motion.div>

        {/* Activity Feed - Full Width on Mobile, Half on Large */}
        <motion.div
          className="col-span-full md:col-span-1 lg:col-span-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
        >
          <ActivityFeed activities={activities} />
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
