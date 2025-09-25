import React, { useState, useEffect } from 'react';
import { tasksAPI } from '../utils/api';
import { Task, User } from '../types';
import { useAuth } from '../context/AuthContext';

const Tasks: React.FC = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState<'all' | 'my' | 'assigned'>('all');

  useEffect(() => {
    fetchTasks();
  }, [filter]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (filter === 'my') {
        params.assignedTo = user?.id;
      }
      const response = await tasksAPI.getTasks(params);
      setTasks(response.data?.data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateTaskStatus = async (taskId: string, newStatus: Task['status']) => {
    try {
      await tasksAPI.updateTask(taskId, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const getTasksByStatus = (status: Task['status']) => {
    return tasks.filter(task => task.status === status);
  };

  const TaskCard: React.FC<{ task: Task }> = ({ task }) => (
    <div className="glass-card p-4 mb-3 cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105" onClick={() => setSelectedTask(task)}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-white font-semibold text-sm line-clamp-2">{task.title}</h3>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
          task.priority === 'urgent' ? 'bg-red-500/20 text-red-300' :
          task.priority === 'high' ? 'bg-orange-500/20 text-orange-300' :
          task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
          'bg-green-500/20 text-green-300'
        }`}>
          {task.priority}
        </div>
      </div>

      <p className="text-white/70 text-xs line-clamp-2 mb-3">{task.description}</p>

      <div className="flex justify-between items-center text-xs text-white/60">
        <span>{task.assignedTo.name}</span>
        {task.dueDate && (
          <span className={`${new Date(task.dueDate) < new Date() ? 'text-red-400' : 'text-yellow-400'}`}>
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>
    </div>
  );

  const KanbanColumn: React.FC<{
    title: string;
    status: Task['status'];
    tasks: Task[];
    color: string;
    icon: string;
    emptyMessage: string;
  }> = ({ title, status, tasks, color, icon, emptyMessage }) => (
    <div className="kanban-column">
      <div className="column-header p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-t-2xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${color}`}></div>
            <h3 className="font-semibold text-white">{title}</h3>
          </div>
          <span className={`bg-white/20 text-white px-2 py-1 rounded-lg text-sm font-medium`}>
            {tasks.length}
          </span>
        </div>
      </div>

      <div className="column-content min-h-96 p-4 bg-white/[0.02] backdrop-blur-sm border-x border-b border-white/10 rounded-b-2xl">
        {tasks.length > 0 ? (
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard key={task._id} task={task} />
            ))}
          </div>
        ) : (
          <div className="empty-state flex flex-col items-center justify-center h-64 text-center">
            <div className={`w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4`}>
              <svg className="w-8 h-8 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
              </svg>
            </div>
            <p className="text-slate-400 font-medium">{emptyMessage}</p>
            <p className="text-slate-500 text-sm mt-1">Tasks will appear here when created</p>
          </div>
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
      </div>
    );
  }

  const totalTasks = tasks.length;
  const completedTasks = getTasksByStatus('done').length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="task-manager-page">
      {/* Header Section */}
      <div className="task-header mb-8">
        {/* Main Title */}
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10">
            <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Task Manager
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-slate-400 text-lg mb-6">
          Manage your team's tasks with our advanced Kanban board
        </p>

        {/* Action Bar */}
        <div className="flex justify-between items-center">
          {/* Filter Dropdown */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
          >
            <option value="all">All Tasks</option>
            <option value="my">My Tasks</option>
            <option value="assigned">Assigned to Me</option>
          </select>

          {/* New Task Button */}
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 px-6 py-2 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              New Task
            </span>
          </button>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar flex gap-4 mb-6">
        <div className="stat-item bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <div>
            <p className="text-sm text-slate-400">Total Tasks</p>
            <p className="text-lg font-semibold text-white">{totalTasks}</p>
          </div>
        </div>

        <div className="stat-item bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <div>
            <p className="text-sm text-slate-400">Completion Rate</p>
            <p className="text-lg font-semibold text-white">{completionRate}%</p>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="kanban-board grid grid-cols-1 md:grid-cols-3 gap-6">
        <KanbanColumn
          title="To Do"
          status="todo"
          tasks={getTasksByStatus('todo')}
          color="bg-red-400"
          icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          emptyMessage="No tasks in to do"
        />
        <KanbanColumn
          title="In Progress"
          status="in-progress"
          tasks={getTasksByStatus('in-progress')}
          color="bg-yellow-400"
          icon="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
          emptyMessage="No tasks in progress"
        />
        <KanbanColumn
          title="Done"
          status="done"
          tasks={getTasksByStatus('done')}
          color="bg-green-400"
          icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          emptyMessage="No tasks completed"
        />
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={() => setSelectedTask(null)}>
          <div className="glass-card max-w-2xl w-full max-h-96 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-xl font-bold text-white">{selectedTask.title}</h2>
              <button onClick={() => setSelectedTask(null)} className="text-white/60 hover:text-white">
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">Description</label>
                <p className="text-white/70">{selectedTask.description || 'No description provided'}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Assigned To</label>
                  <p className="text-white">{selectedTask.assignedTo.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Assigned By</label>
                  <p className="text-white">{selectedTask.assignedBy.name}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Priority</label>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedTask.priority === 'urgent' ? 'bg-red-500/20 text-red-300' :
                    selectedTask.priority === 'high' ? 'bg-orange-500/20 text-orange-300' :
                    selectedTask.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                    'bg-green-500/20 text-green-300'
                  }`}>
                    {selectedTask.priority}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Status</label>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    selectedTask.status === 'done' ? 'bg-green-500/20 text-green-300' :
                    selectedTask.status === 'in-progress' ? 'bg-blue-500/20 text-blue-300' :
                    'bg-gray-500/20 text-gray-300'
                  }`}>
                    {selectedTask.status.replace('-', ' ')}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Due Date</label>
                  <p className="text-white text-sm">
                    {selectedTask.dueDate ? new Date(selectedTask.dueDate).toLocaleDateString() : 'No due date'}
                  </p>
                </div>
              </div>

              {selectedTask.tags && selectedTask.tags.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-2">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedTask.tags.map((tag, index) => (
                      <span key={index} className="bg-primary-500/20 text-primary-300 px-2 py-1 rounded-full text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
