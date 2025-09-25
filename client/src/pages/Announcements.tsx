import React, { useState, useEffect } from 'react';
import { announcementsAPI } from '../utils/api';
import { Announcement } from '../types';
import { useAuth } from '../context/AuthContext';

const Announcements: React.FC = () => {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'pinned'>('all');

  useEffect(() => {
    fetchAnnouncements();
  }, [filter]);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await announcementsAPI.getAnnouncements();
      let data = response.data?.data || [];

      // Apply filters
      if (filter === 'unread') {
        data = data.filter(announcement =>
          !announcement.readBy.some(read => read.userId === user?.id)
        );
      } else if (filter === 'pinned') {
        data = data.filter(announcement => announcement.isPinned);
      }

      setAnnouncements(data);
    } catch (error) {
      console.error('Error fetching announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'high': return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'medium': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'low': return 'bg-green-500/20 text-green-300 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'general': return '📢';
      case 'policy': return '📋';
      case 'event': return '🎉';
      case 'system': return '⚙️';
      case 'holiday': return '🏖️';
      default: return '📢';
    }
  };

  const isRead = (announcement: Announcement) => {
    return announcement.readBy.some(read => read.userId === user?.id);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Announcements</h1>
          <p className="text-white/70">Stay updated with company news and important information</p>
        </div>

        <div className="flex space-x-4">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="input-field"
          >
            <option value="all">All Announcements</option>
            <option value="unread">Unread Only</option>
            <option value="pinned">Pinned Only</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Announcements List */}
        <div className="space-y-4">
          {announcements.length > 0 ? (
            announcements.map((announcement) => (
              <div
                key={announcement._id}
                className={`glass-card cursor-pointer transition-all duration-200 hover:shadow-xl ${
                  !isRead(announcement) ? 'ring-2 ring-primary-400/50' : ''
                } ${announcement.isPinned ? 'border-l-4 border-primary-400' : ''}`}
                onClick={() => setSelectedAnnouncement(announcement)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{getCategoryIcon(announcement.category)}</span>
                    <div>
                      <h3 className="text-white font-semibold text-lg line-clamp-1">
                        {announcement.title}
                      </h3>
                      <p className="text-white/60 text-sm">
                        {announcement.author.name} • {new Date(announcement.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {announcement.isPinned && (
                      <span className="text-yellow-400">📌</span>
                    )}
                    {!isRead(announcement) && (
                      <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                    )}
                  </div>
                </div>

                <p className="text-white/80 line-clamp-3 mb-3">
                  {announcement.content}
                </p>

                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(announcement.priority)}`}>
                    {announcement.priority.toUpperCase()}
                  </span>
                  <div className="flex items-center space-x-4 text-sm text-white/60">
                    <span>👍 {announcement.likes.length}</span>
                    <span>💬 {announcement.comments.length}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="glass-card text-center py-12">
              <div className="text-6xl mb-4">📢</div>
              <h3 className="text-xl font-semibold text-white mb-2">No announcements found</h3>
              <p className="text-white/60">
                {filter === 'unread' ? 'You\'ve read all announcements!' :
                 filter === 'pinned' ? 'No pinned announcements.' :
                 'No announcements available.'}
              </p>
            </div>
          )}
        </div>

        {/* Announcement Detail */}
        <div className="lg:sticky lg:top-6">
          {selectedAnnouncement ? (
            <div className="glass-card">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{getCategoryIcon(selectedAnnouncement.category)}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-white">{selectedAnnouncement.title}</h2>
                    <p className="text-white/60">
                      By {selectedAnnouncement.author.name} • {new Date(selectedAnnouncement.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {selectedAnnouncement.isPinned && (
                  <span className="text-yellow-400 text-xl">📌</span>
                )}
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(selectedAnnouncement.priority)}`}>
                  {selectedAnnouncement.priority.toUpperCase()}
                </span>
                <span className="text-white/60 capitalize">
                  {selectedAnnouncement.category.replace('-', ' ')}
                </span>
                <span className="text-white/60">
                  {selectedAnnouncement.targetAudience}
                </span>
              </div>

              <div className="prose prose-invert max-w-none mb-6">
                <p className="text-white/90 leading-relaxed whitespace-pre-wrap">
                  {selectedAnnouncement.content}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center space-x-6 text-sm text-white/60">
                  <span>👍 {selectedAnnouncement.likes.length} likes</span>
                  <span>💬 {selectedAnnouncement.comments.length} comments</span>
                  <span>👁️ {selectedAnnouncement.readBy.length} reads</span>
                </div>
                <div className="flex space-x-2">
                  <button className="btn-secondary text-sm">
                    👍 Like
                  </button>
                  <button className="btn-secondary text-sm">
                    💬 Comment
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card text-center py-12">
              <div className="text-6xl mb-4">📄</div>
              <h3 className="text-xl font-semibold text-white mb-2">Select an announcement</h3>
              <p className="text-white/60">Click on any announcement to view its details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Announcements;
