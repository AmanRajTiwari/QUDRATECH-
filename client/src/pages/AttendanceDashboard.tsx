import React, { useState, useEffect, useRef } from 'react';
import { attendanceAPI } from '../utils/api';
import { Attendance } from '../types';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

// Helper components for clock, heatmap, progress rings, timeline, notifications etc.
// For brevity, some components will be simplified or stubbed.

const DigitalClock: React.FC = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="text-white text-3xl font-mono tracking-widest select-none">
      {time.toLocaleTimeString()}
    </div>
  );
};

const AnalogClock: React.FC = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const seconds = time.getSeconds();
  const minutes = time.getMinutes();
  const hours = time.getHours();
  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24">
      <circle cx="50" cy="50" r="48" stroke="#7c3aed" strokeWidth="4" fill="none" />
      <line
        x1="50"
        y1="50"
        x2={50 + 35 * Math.sin((Math.PI * 2 * hours) / 12)}
        y2={50 - 35 * Math.cos((Math.PI * 2 * hours) / 12)}
        stroke="#a78bfa"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="50"
        x2={50 + 40 * Math.sin((Math.PI * 2 * minutes) / 60)}
        y2={50 - 40 * Math.cos((Math.PI * 2 * minutes) / 60)}
        stroke="#c4b5fd"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="50"
        x2={50 + 45 * Math.sin((Math.PI * 2 * seconds) / 60)}
        y2={50 - 45 * Math.cos((Math.PI * 2 * seconds) / 60)}
        stroke="#d8b4fe"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};

const StatusBadge: React.FC<{ status: 'present' | 'absent' | 'late' | 'half-day' }> = ({ status }) => {
  const colors: Record<'present' | 'absent' | 'late' | 'half-day', string> = {
    present: 'bg-green-500 text-green-100 animate-pulse',
    absent: 'bg-red-500 text-red-100 animate-pulse',
    late: 'bg-yellow-500 text-yellow-100 animate-pulse',
    'half-day': 'bg-orange-500 text-orange-100 animate-pulse',
  };
  return (
    <span className={`px-3 py-1 rounded-full font-semibold ${colors[status] || 'bg-gray-400 text-gray-100'}`}>
      {status.toUpperCase()}
    </span>
  );
};

// Placeholder for heatmap calendar
const HeatmapCalendar: React.FC<{ attendance: Attendance[] }> = ({ attendance }) => {
  // Simplified: show colored squares for days
  return (
    <div className="grid grid-cols-7 gap-1 p-2 bg-white/10 rounded-lg">
      {Array.from({ length: 30 }).map((_, i) => {
        const day = i + 1;
        const record = attendance.find(a => new Date(a.date).getDate() === day);
        const color = record
          ? record.status === 'present' ? 'bg-green-500' :
            record.status === 'absent' ? 'bg-red-500' :
            record.status === 'late' ? 'bg-yellow-500' :
            'bg-orange-500'
          : 'bg-gray-700';
        return <div key={i} className={`${color} w-6 h-6 rounded`} title={`Day ${day}: ${record ? record.status : 'No data'}`}></div>;
      })}
    </div>
  );
};

// Placeholder for progress ring
const ProgressRing: React.FC<{ radius: number; stroke: number; progress: number; color: string }> = ({ radius, stroke, progress, color }) => {
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;
  return (
    <svg height={radius * 2} width={radius * 2}>
      <circle
        stroke="#ddd"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <circle
        stroke={color}
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={`${circumference} ${circumference}`}
        style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.5s ease' }}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill={color} fontSize="1.2rem" fontWeight="bold">
        {progress}%
      </text>
    </svg>
  );
};

// Animated counter
const AnimatedCounter: React.FC<{ value: number; color: string }> = ({ value, color }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    const duration = 1000;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const current = Math.min(Math.floor((progress / duration) * end), end);
      setCount(current);
      if (progress < duration) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }, [value]);
  return <span className={`text-3xl font-bold ${color}`}>{count}</span>;
};

// Timeline view for attendance history
const TimelineView: React.FC<{ attendance: Attendance[] }> = ({ attendance }) => {
  return (
    <div className="space-y-6">
      {attendance.map(record => (
        <div key={record._id} className="flex items-center space-x-4">
          <div className={`w-4 h-4 rounded-full ${
            record.status === 'present' ? 'bg-green-400' :
            record.status === 'absent' ? 'bg-red-400' :
            record.status === 'late' ? 'bg-yellow-400' :
            'bg-orange-400'
          }`}></div>
          <div>
            <p className="text-white font-semibold">{new Date(record.date).toLocaleDateString()}</p>
            <p className="text-white/70">{record.status.replace('-', ' ')}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

// Notification Toast
const Toast: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed bottom-4 right-4 bg-purple-700 text-white px-4 py-2 rounded shadow-lg"
    >
      {message}
    </motion.div>
  );
};

const AttendanceDashboard: React.FC = () => {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState<string[]>([]);
  const [today, setToday] = useState(new Date());
  const [todayRecord, setTodayRecord] = useState<Attendance | null>(null);
  const [checkInDisabled, setCheckInDisabled] = useState(false);
  const [checkOutDisabled, setCheckOutDisabled] = useState(false);

  // Fetch attendance data
  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const response = await attendanceAPI.getMyAttendance();
      const data = response.data?.data || [];
      setAttendance(data);
      // Find today's attendance record
      const todayStr = new Date().toISOString().split('T')[0];
      const todayAtt = data.find((a: Attendance) => a.date.startsWith(todayStr)) || null;
      setTodayRecord(todayAtt);
      setCheckInDisabled(!!(todayAtt && todayAtt.checkInTime));
      setCheckOutDisabled(!!(todayAtt && todayAtt.checkOutTime));
    } catch (error) {
      console.error('Error fetching attendance:', error);
    } finally {
      setLoading(false);
    }
  };

  // Check-in function
  const handleCheckIn = async () => {
    if (checkInDisabled) return;
    try {
      await attendanceAPI.markAttendance({
        date: new Date().toISOString().split('T')[0],
        status: 'present',
        location: 'Office',
        checkInTime: new Date().toISOString(),
      });
      setCheckInDisabled(true);
      fetchAttendance();
      setNotifications(prev => [...prev, 'Checked in successfully']);
    } catch (error) {
      console.error('Error during check-in:', error);
    }
  };

  // Check-out function
  const handleCheckOut = async () => {
    if (checkOutDisabled) return;
    try {
      // Use updateAttendance to mark check-out since markCheckOut does not exist
      if (!todayRecord) {
        console.error('No attendance record for today to check out');
        return;
      }
      await attendanceAPI.updateAttendance(todayRecord._id, {
        checkOutTime: new Date().toISOString(),
      });
      setCheckOutDisabled(true);
      fetchAttendance();
      setNotifications(prev => [...prev, 'Checked out successfully']);
    } catch (error) {
      console.error('Error during check-out:', error);
    }
  };

  // Simulate real-time updates with polling every 30 seconds
  useEffect(() => {
    fetchAttendance();
    const interval = setInterval(() => {
      fetchAttendance();
      setToday(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Simulate notification for lateness
  useEffect(() => {
    const lateRecord = attendance.find(a => a.status === 'late');
    if (lateRecord) {
      setNotifications(prev => [...prev, `You’re late by 5 min on ${new Date(lateRecord.date).toLocaleDateString()}`]);
    }
  }, [attendance]);

  const stats = {
    present: attendance.filter(a => a.status === 'present').length,
    absent: attendance.filter(a => a.status === 'absent').length,
    late: attendance.filter(a => a.status === 'late').length,
    halfDay: attendance.filter(a => a.status === 'half-day').length,
    total: attendance.length,
  };

  return (
    <div className="p-6 space-y-8 text-white">
      {/* Real-time Clock */}
      <div className="flex items-center space-x-6">
        <DigitalClock />
        <AnalogClock />
      </div>

      {/* Check-in / Check-out Buttons */}
      <div className="flex space-x-4">
        <button
          onClick={handleCheckIn}
          disabled={checkInDisabled}
          className={`btn-primary ${checkInDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
        >
          {checkInDisabled ? `Checked In at ${todayRecord?.checkInTime ? new Date(todayRecord.checkInTime).toLocaleTimeString() : ''}` : 'Check In'}
        </button>
        <button
          onClick={handleCheckOut}
          disabled={checkOutDisabled}
          className={`btn-secondary ${checkOutDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
        >
          {checkOutDisabled ? `Checked Out at ${todayRecord?.checkOutTime ? new Date(todayRecord.checkOutTime).toLocaleTimeString() : ''}` : 'Check Out'}
        </button>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div whileHover={{ scale: 1.05 }} className="glass-card p-6 rounded-xl border-gradient-purple shadow-neon cursor-pointer">
          <h3 className="text-lg font-semibold mb-2">Present</h3>
          <AnimatedCounter value={stats.present} color="text-green-400" />
          <StatusBadge status="present" />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="glass-card p-6 rounded-xl border-gradient-red shadow-neon cursor-pointer">
          <h3 className="text-lg font-semibold mb-2">Absent</h3>
          <AnimatedCounter value={stats.absent} color="text-red-400" />
          <StatusBadge status="absent" />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="glass-card p-6 rounded-xl border-gradient-yellow shadow-neon cursor-pointer">
          <h3 className="text-lg font-semibold mb-2">Late</h3>
          <AnimatedCounter value={stats.late} color="text-yellow-400" />
          <StatusBadge status="late" />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="glass-card p-6 rounded-xl border-gradient-orange shadow-neon cursor-pointer">
          <h3 className="text-lg font-semibold mb-2">Half Day</h3>
          <AnimatedCounter value={stats.halfDay} color="text-orange-400" />
          <StatusBadge status="half-day" />
        </motion.div>
      </div>

      {/* Heatmap Calendar */}
      <div className="glass-card p-6 rounded-xl border-gradient-purple shadow-neon">
        <h3 className="text-xl font-semibold mb-4">Attendance Heatmap</h3>
        <HeatmapCalendar attendance={attendance} />
      </div>

      {/* Progress Rings */}
      <div className="flex space-x-8 justify-center">
        <ProgressRing radius={60} stroke={8} progress={(stats.present / stats.total) * 100 || 0} color="#22c55e" />
        <ProgressRing radius={60} stroke={8} progress={(stats.absent / stats.total) * 100 || 0} color="#ef4444" />
        <ProgressRing radius={60} stroke={8} progress={(stats.late / stats.total) * 100 || 0} color="#facc15" />
        <ProgressRing radius={60} stroke={8} progress={(stats.halfDay / stats.total) * 100 || 0} color="#f97316" />
      </div>

      {/* Attendance History Timeline */}
      <div className="glass-card p-6 rounded-xl border-gradient-purple shadow-neon">
        <h3 className="text-xl font-semibold mb-4">Attendance History</h3>
        <TimelineView attendance={attendance} />
      </div>

      {/* Notifications */}
      {notifications.map((msg, idx) => (
        <Toast key={idx} message={msg} onClose={() => setNotifications(notifications.filter((_, i) => i !== idx))} />
      ))}
    </div>
  );
};

export default AttendanceDashboard;
