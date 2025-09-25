
import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Megaphone, CheckSquare, Calendar } from 'lucide-react';

interface Activity {
  id: string;
  type: 'discussion' | 'announcement' | 'task' | 'attendance';
  title: string;
  description: string;
  time: string;
  user: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  const getIcon = (type: Activity['type']) => {
    switch (type) {
      case 'discussion':
        return MessageSquare;
      case 'announcement':
        return Megaphone;
      case 'task':
        return CheckSquare;
      case 'attendance':
        return Calendar;
      default:
        return MessageSquare;
    }
  };

  const getIconColor = (type: Activity['type']) => {
    switch (type) {
      case 'discussion':
        return 'text-blue-400';
      case 'announcement':
        return 'text-purple-400';
      case 'task':
        return 'text-green-400';
      case 'attendance':
        return 'text-cyan-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="glass-card"
    >
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Recent Activity</h3>
        <p className="text-white/70 text-sm">Latest updates from your team</p>
      </div>

      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities.map((activity, index) => {
          const Icon = getIcon(activity.type);
          const iconColor = getIconColor(activity.type);

          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-3 p-3 rounded-xl hover:bg-white/5 transition-all duration-200"
            >
              <div className={`p-2 rounded-lg bg-white/10 ${iconColor}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium text-sm truncate">
                  {activity.title}
                </h4>
                <p className="text-white/70 text-xs mt-1 line-clamp-2">
                  {activity.description}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-white/50 text-xs">{activity.user}</span>
                  <span className="text-white/50 text-xs">{activity.time}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ActivityFeed;
