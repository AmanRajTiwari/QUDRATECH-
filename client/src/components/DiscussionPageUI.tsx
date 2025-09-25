import React, { useState, useEffect } from 'react';
import { discussionsAPI } from '../utils/api';
import { Discussion } from '../types';
import { motion } from 'framer-motion';

const DiscussionPageUI: React.FC = () => {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDiscussion, setSelectedDiscussion] = useState<Discussion | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState({
    title: '',
    content: '',
    tags: '',
  });

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {
    setLoading(true);
    try {
      const response = await discussionsAPI.getDiscussions();
      // Filter discussions based on selectedFilter if needed
      setDiscussions(response.data?.data || []);
    } catch (error) {
      console.error('Error fetching discussions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDiscussion = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const tags = createForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      await discussionsAPI.createDiscussion({
        title: createForm.title,
        content: createForm.content,
        tags,
      });
      setShowCreateModal(false);
      setCreateForm({ title: '', content: '', tags: '' });
      fetchDiscussions();
    } catch (error) {
      console.error('Error creating discussion:', error);
    }
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden flex flex-col" style={{ background: "var(--bg-primary)" }}>
      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Implement floating neon dots or particles here */}
        <div className="particles"></div>
      </div>

      {/* Header */}
      <header className="flex flex-col md:flex-row items-center justify-between p-6 bg-glass border border-white/20 backdrop-blur-lg space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
            Team Discussions
          </h1>
          <p className="text-white/70 text-sm mt-1">Collaborate and share ideas with your team in real-time</p>
        </div>
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
          <input
            type="search"
            placeholder="Search discussions..."
            className="input-field max-w-xs w-full"
          />
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn-primary bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:scale-105 transition-transform duration-300 flex items-center space-x-2"
          >
            <span>+</span>
            <span>New Discussion</span>
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="px-6 max-w-screen-xl mx-auto flex-1 overflow-y-auto w-full">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 skeleton h-48"></div>
            ))}
          </div>
        ) : discussions.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96">
            <div className="glass rounded-full p-8 mb-4">
              <span className="text-6xl">💬</span>
            </div>
            <h3 className="text-white text-xl font-semibold mb-2">No discussions yet</h3>
            <p className="text-white/70 text-center">Start a new discussion to collaborate with your team</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              {discussions.map(discussion => {
                const lastMessage = discussion.replies.length > 0 ? discussion.replies[discussion.replies.length - 1].content : discussion.content;
                const lastActive = discussion.replies.length > 0 ? discussion.replies[discussion.replies.length - 1].createdAt : discussion.updatedAt;
                return (
                  <motion.div
                    key={discussion._id}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-4 cursor-pointer transition-transform duration-300 hover:shadow-glow hover:-translate-y-1 flex flex-col"
                    onClick={() => setSelectedDiscussion(discussion)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center space-x-4 mb-3">
                      <img
                        src={discussion.userId.avatar || '/default-avatar.png'}
                        alt={discussion.userId.name}
                        className="w-10 h-10 rounded-full border border-white/20"
                      />
                      <div className="flex flex-col">
                        <h3 className="text-white font-semibold text-lg line-clamp-1">
                          {discussion.title}
                        </h3>
                        <div className="text-white/70 text-xs">
                          {discussion.userId.name} · {new Date(discussion.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <p className="text-white/70 text-sm line-clamp-3 mb-4 flex-1">
                      {lastMessage}
                    </p>
                    <div className="flex items-center justify-between text-white/60 text-xs">
                      <div className="flex space-x-3">
                        <span>💬 {discussion.replies.length}</span>
                        <span>👍 {discussion.likes.length}</span>
                      </div>
                      <div className="text-white/50 text-xs italic">
                        Last active: {new Date(lastActive).toLocaleString()}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
            {/* Load More Button */}
            <div className="flex justify-center mt-6">
              <button className="btn-primary glass rounded-xl px-8 py-3">
                Load More
              </button>
            </div>
          </>
        )}
      </main>

      {/* Create Discussion Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-30"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="glass-card max-w-lg w-full p-6"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="text-white text-2xl font-bold mb-4">New Discussion</h2>
            <form onSubmit={handleCreateDiscussion} className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                required
                value={createForm.title}
                onChange={e => setCreateForm({ ...createForm, title: e.target.value })}
                className="input-field w-full"
              />
              <textarea
                placeholder="Content"
                required
                rows={5}
                value={createForm.content}
                onChange={e => setCreateForm({ ...createForm, content: e.target.value })}
                className="input-field w-full resize-none"
              />
              <input
                type="text"
                placeholder="Tags (comma separated)"
                value={createForm.tags}
                onChange={e => setCreateForm({ ...createForm, tags: e.target.value })}
                className="input-field w-full"
              />
              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiscussionPageUI;
