import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Area, AreaChart, XAxis, YAxis } from 'recharts';
import { TrendingUp, Calendar, BarChart3, Eye, EyeOff } from 'lucide-react';

interface ChartsSectionProps {
  attendanceData: { date: string; attendance: number }[];
  taskDistribution: { name: string; value: number; color: string }[];
}

const ChartsSection: React.FC<ChartsSectionProps> = ({ attendanceData, taskDistribution }) => {
  const [timeRange, setTimeRange] = useState<'7D' | '30D' | '90D'>('7D');
  const [showAttendance, setShowAttendance] = useState(true);
  const [showTasks, setShowTasks] = useState(true);

  // Enhanced attendance data with gradient fill
  const enhancedAttendanceData = attendanceData.map((item, index) => ({
    ...item,
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    fill: `rgba(34, 211, 238, ${0.1 + (index / attendanceData.length) * 0.3})`
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-black/90 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl">
          <p className="text-white font-semibold">{`Date: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {`${entry.name}: ${entry.value}${entry.name === 'Attendance' ? '%' : ''}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const PieTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-black/90 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl">
          <p className="text-white font-semibold">{data.name}</p>
          <p className="text-cyan-400 text-sm">{`Tasks: ${data.value}`}</p>
          <p className="text-white/60 text-xs">{`${((data.value / taskDistribution.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(1)}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Attendance Trend Chart */}
      {showAttendance && (
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-purple-500/5"></div>

          {/* Header */}
          <div className="relative z-10 p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-cyan-500/20 backdrop-blur-sm border border-cyan-500/30">
                  <TrendingUp className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Attendance Trend</h3>
                  <p className="text-white/60 text-sm">Team attendance over time</p>
                </div>
              </div>

              {/* Time Range Selector */}
              <div className="flex gap-2">
                {(['7D', '30D', '90D'] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold transition-all duration-300 ${
                      timeRange === range
                        ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                        : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="relative z-10 p-6">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={enhancedAttendanceData}>
                <defs>
                  <linearGradient id="attendanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#9CA3AF', fontSize: 12 }}
                  domain={[0, 100]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="attendance"
                  stroke="#22D3EE"
                  strokeWidth={3}
                  fill="url(#attendanceGradient)"
                  dot={{ fill: '#22D3EE', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, stroke: '#22D3EE', strokeWidth: 2, fill: '#0F172A' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Task Distribution Chart */}
      {showTasks && (
        <motion.div
          className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          {/* Animated Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-orange-500/5"></div>

          {/* Header */}
          <div className="relative z-10 p-6 border-b border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-500/20 backdrop-blur-sm border border-purple-500/30">
                  <BarChart3 className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Task Distribution</h3>
                  <p className="text-white/60 text-sm">Current task status breakdown</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="relative z-10 p-6">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              {/* Pie Chart */}
              <div className="flex-1">
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={taskDistribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      innerRadius={40}
                      fill="#8884d8"
                      stroke="none"
                    >
                      {taskDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<PieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend */}
              <div className="flex-1 space-y-3">
                {taskDistribution.map((item, index) => (
                  <motion.div
                    key={item.name}
                    className="flex items-center justify-between p-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.5 }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-white font-semibold">{item.name}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-bold">{item.value}</div>
                      <div className="text-white/60 text-sm">
                        {((item.value / taskDistribution.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Chart Controls */}
      <motion.div
        className="flex justify-center gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <button
          onClick={() => setShowAttendance(!showAttendance)}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold transition-all duration-300 ${
            showAttendance
              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
              : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
          }`}
        >
          {showAttendance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          Attendance
        </button>
        <button
          onClick={() => setShowTasks(!showTasks)}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-semibold transition-all duration-300 ${
            showTasks
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
              : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
          }`}
        >
          {showTasks ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          Tasks
        </button>
      </motion.div>
    </div>
  );
};

export default ChartsSection;
