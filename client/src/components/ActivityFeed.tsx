import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, MessageCircle, Megaphone, CheckSquare, Clock, ChevronDown } from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'discussion' | 'announcement' | 'task';
  title: string;
  date: string;
  time?: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  user?: string;
}

interface ActivityFeedProps {
  activities: ActivityItem[];
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities }) => {
  const [filter, setFilter] = useState<'all' | 'discussion' | 'announcement' | 'task'>('all');
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'discussion': return <MessageCircle className="w-5 h-5 text-blue-400" />;
      case 'announcement': return <Megaphone className="w-5 h-5 text-purple-400" />;
      case 'task': return <CheckSquare className="w-5 h-5 text-green-400" />;
      default: return <Activity className="w-5 h-5 text-gray-400" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'discussion': return 'from-blue-500/20 to-cyan-500/20';
      case 'announcement': return 'from-purple-500/20 to-pink-500/20';
      case 'task': return 'from-green-500/20 to-emerald-500/20';
      default: return 'from-gray-500/20 to-slate-500/20';
    }
  };

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const filteredActivities = activities.filter(activity =>
    filter === 'all' || activity.type === filter
  );

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <motion.div
      className="relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-purple-500/5 to-pink-500/5"></div>

      {/* Header */}
      <div className="relative z-10 p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/20 backdrop-blur-sm border border-indigo-500/30">
              <Activity className="w-5 h-5 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Recent Activity</h3>
              <p className="text-white/60 text-sm">Latest team updates and actions</p>
            </div>
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="appearance-none bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-2 pr-8 text-white text-sm font-semibold focus:outline-none focus:border-indigo-500/50 transition-colors cursor-pointer"
            >
              <option value="all" className="bg-slate-800">All Activities</option>
              <option value="discussion" className="bg-slate-800">Discussions</option>
              <option value="announcement" className="bg-slate-800">Announcements</option>
              <option value="task" className="bg-slate-800">Tasks</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/60 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="relative z-10 max-h-96 overflow-y-auto">
        {filteredActivities.length === 0 ? (
          <motion.div
            className="p-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Activity className="w-12 h-12 text-white/20 mx-auto mb-4" />
            <p className="text-white/60">No activities found</p>
          </motion.div>
        ) : (
          filteredActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              className="border-b border-white/5 last:border-b-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div
                className="p-4 hover:bg-white/5 transition-colors cursor-pointer"
                onClick={() => toggleExpanded(activity.id)}
              >
                <div className="flex items-start gap-4">
                  {/* Activity Icon */}
                  <div className={`p-2 rounded-xl bg-gradient-to-r ${getActivityColor(activity.type)} backdrop-blur-sm border border-white/10 flex-shrink-0`}>
                    {getActivityIcon(activity.type)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-sm leading-tight mb-1">
                          {activity.title}
                        </h4>
                        {activity.description && (
                          <p className="text-white/70 text-xs leading-relaxed mb-2">
                            {activity.description}
                          </p>
                        )}
                        <div className="flex items-center gap-3 text-xs text-white/50">
                          {activity.user && (
                            <span className="flex items-center gap-1">
                              <div className="w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full"></div>
                              {activity.user}
                            </span>
                          )}
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {activity.time || activity.date}
                          </span>
                        </div>
                      </div>

                      {/* Priority Badge & Expand Icon */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {activity.priority && (
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(activity.priority)}`}>
                            {activity.priority}
                          </span>
                        )}
                        <motion.div
                          animate={{ rotate: expandedItems.has(activity.id) ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ChevronDown className="w-4 h-4 text-white/60" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {expandedItems.has(activity.id) && (
                  <motion.div
                    className="mt-4 p-3 rounded-2xl bg-white/5 border border-white/10"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-white/80 text-sm">
                      <p className="mb-2">Additional details about this activity would appear here. This could include comments, attachments, or related information.</p>
                      <div className="flex gap-2">
                        <button className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-lg text-xs font-semibold hover:bg-cyan-500/30 transition-colors">
                          View Details
                        </button>
                        <button className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-xs font-semibold hover:bg-purple-500/30 transition-colors">
                          Comment
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Footer Stats */}
      <div className="relative z-10 p-4 border-t border-white/10 bg-white/5">
        <div className="flex justify-between text-xs text-white/60">
          <span>{filteredActivities.length} activities</span>
          <span>Last updated: 2 min ago</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ActivityFeed;
