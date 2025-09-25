import React from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, CheckSquare, FileText, ArrowUp, ArrowDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: string;
  delay: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, color, delay }) => {
  return (
    <motion.div
      className="group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{
        y: -8,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
    >
      {/* Animated Background Gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

      {/* Glowing Border Effect */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
            }}
            animate={{
              y: [-10, -20, -10],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-6">
        {/* Icon and Trend */}
        <div className="flex items-center justify-between mb-4">
          <div className={`p-3 rounded-2xl bg-gradient-to-r ${color} backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
          {trend && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
              trend.isPositive
                ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {trend.isPositive ? (
                <ArrowUp className="w-3 h-3" />
              ) : (
                <ArrowDown className="w-3 h-3" />
              )}
              {Math.abs(trend.value)}%
            </div>
          )}
        </div>

        {/* Value */}
        <div className="mb-2">
          <div className="text-3xl md:text-4xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
            {typeof value === 'number' ? value.toLocaleString() : value}
          </div>
        </div>

        {/* Title */}
        <div className="text-sm text-white/60 uppercase tracking-wider font-semibold">
          {title}
        </div>

        {/* Progress Bar for some stats */}
        {title === 'Attendance %' && (
          <div className="mt-4">
            <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-400 to-cyan-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ duration: 1.5, delay: delay + 0.3, ease: "easeOut" }}
              />
            </div>
          </div>
        )}

        {title === 'Active Tasks' && (
          <div className="mt-4 flex gap-1">
            <div className="flex-1 bg-green-500/20 rounded-full h-2 overflow-hidden">
              <div className="w-4/5 h-full bg-gradient-to-r from-green-400 to-green-300 rounded-full"></div>
            </div>
            <div className="flex-1 bg-yellow-500/20 rounded-full h-2 overflow-hidden">
              <div className="w-3/5 h-full bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-full"></div>
            </div>
            <div className="flex-1 bg-red-500/20 rounded-full h-2 overflow-hidden">
              <div className="w-1/5 h-full bg-gradient-to-r from-red-400 to-red-300 rounded-full"></div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

interface StatsCardsProps {
  totalMembers: number;
  attendancePercent: number;
  activeTasks: number;
  reportsCount: number;
}

const StatsCards: React.FC<StatsCardsProps> = ({
  totalMembers,
  attendancePercent,
  activeTasks,
  reportsCount,
}) => {
  const stats = [
    {
      title: 'Total Members',
      value: totalMembers,
      icon: <Users className="w-6 h-6 text-cyan-400" />,
      trend: { value: 5, isPositive: true },
      color: 'from-cyan-500/20 to-blue-500/20',
      delay: 0.1
    },
    {
      title: 'Attendance %',
      value: attendancePercent,
      icon: <TrendingUp className="w-6 h-6 text-green-400" />,
      trend: { value: 2, isPositive: true },
      color: 'from-green-500/20 to-cyan-500/20',
      delay: 0.2
    },
    {
      title: 'Active Tasks',
      value: activeTasks,
      icon: <CheckSquare className="w-6 h-6 text-yellow-400" />,
      trend: { value: 8, isPositive: false },
      color: 'from-yellow-500/20 to-orange-500/20',
      delay: 0.3
    },
    {
      title: 'Reports Count',
      value: reportsCount,
      icon: <FileText className="w-6 h-6 text-purple-400" />,
      trend: { value: 12, isPositive: true },
      color: 'from-purple-500/20 to-pink-500/20',
      delay: 0.4
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  );
};

export default StatsCards;
