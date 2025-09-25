import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { reportsAPI, attendanceAPI, tasksAPI } from '../utils/api';
import { Report } from '../types';
import { useAuth } from '../context/AuthContext';

const Reports: React.FC = () => {
  const { user } = useAuth();
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'tasks'>('overview');
  const [attendanceData, setAttendanceData] = useState<any[]>([]);
  const [taskData, setTaskData] = useState<{ statusData: any[]; priorityData: any[] }>({
    statusData: [],
    priorityData: [],
  });

  useEffect(() => {
    fetchReports();
    if (activeTab === 'attendance') fetchAttendanceData();
    if (activeTab === 'tasks') fetchTaskData();
  }, [activeTab]);

  const fetchReports = async () => {
    try {
      const response = await reportsAPI.getReports();
      setReports(response.data?.data || []);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendanceData = async () => {
    try {
      const response = await attendanceAPI.getMyAttendance();
      const attendance = response.data?.data || [];

      // Group by month
      const monthlyData = attendance.reduce((acc: any, record: any) => {
        const month = new Date(record.date).toLocaleString('default', { month: 'short' });
        if (!acc[month]) {
          acc[month] = { month, present: 0, absent: 0, late: 0, 'half-day': 0 };
        }
        acc[month][record.status]++;
        return acc;
      }, {});

      setAttendanceData(Object.values(monthlyData));
    } catch (error) {
      console.error('Error fetching attendance data:', error);
    }
  };

  const fetchTaskData = async () => {
    try {
      const response = await tasksAPI.getTasks();
      const tasks = response.data?.data || [];

      // Group by status
      const statusData = [
        { name: 'To Do', value: tasks.filter(t => t.status === 'todo').length, color: '#94a3b8' },
        { name: 'In Progress', value: tasks.filter(t => t.status === 'in-progress').length, color: '#3b82f6' },
        { name: 'Done', value: tasks.filter(t => t.status === 'done').length, color: '#10b981' },
      ];

      // Group by priority
      const priorityData = [
        { name: 'Low', value: tasks.filter(t => t.priority === 'low').length, color: '#10b981' },
        { name: 'Medium', value: tasks.filter(t => t.priority === 'medium').length, color: '#f59e0b' },
        { name: 'High', value: tasks.filter(t => t.priority === 'high').length, color: '#ef4444' },
        { name: 'Urgent', value: tasks.filter(t => t.priority === 'urgent').length, color: '#7c2d12' },
      ];

      setTaskData({ statusData, priorityData });
    } catch (error) {
      console.error('Error fetching task data:', error);
    }
  };

  const generateAttendanceReport = async () => {
    try {
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 1);
      const endDate = new Date();

      await reportsAPI.createAttendanceReport({
        userId: user?.id,
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
      });

      fetchReports();
    } catch (error) {
      console.error('Error generating attendance report:', error);
    }
  };

  const generateTaskReport = async () => {
    try {
      const startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 1);
      const endDate = new Date();

      await reportsAPI.createTaskReport({
        userId: user?.id,
        startDate: startDate.toISOString().split('T')[0],
        endDate: endDate.toISOString().split('T')[0],
      });

      fetchReports();
    } catch (error) {
      console.error('Error generating task report:', error);
    }
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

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
          <h1 className="text-3xl font-bold text-white mb-2">Reports & Analytics</h1>
          <p className="text-white/70">View insights and generate reports for your data</p>
        </div>

        <div className="flex space-x-4">
          <button onClick={generateAttendanceReport} className="btn-secondary">
            Generate Attendance Report
          </button>
          <button onClick={generateTaskReport} className="btn-primary">
            Generate Task Report
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-white/10 p-1 rounded-xl">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'attendance', label: 'Attendance' },
          { id: 'tasks', label: 'Tasks' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-primary-500 text-white shadow-lg'
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card">
              <h3 className="text-lg font-semibold text-white mb-4">Recent Reports</h3>
              <div className="space-y-3">
                {reports.slice(0, 5).map((report) => (
                  <div key={report._id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{report.title}</p>
                      <p className="text-white/60 text-sm capitalize">{report.type}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      report.status === 'published' ? 'bg-green-500/20 text-green-300' :
                      report.status === 'draft' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-gray-500/20 text-gray-300'
                    }`}>
                      {report.status}
                    </span>
                  </div>
                ))}
                {reports.length === 0 && (
                  <p className="text-white/60 text-center py-4">No reports generated yet</p>
                )}
              </div>
            </div>

            <div className="glass-card">
              <h3 className="text-lg font-semibold text-white mb-4">Report Types</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Attendance Reports</span>
                  <span className="text-white font-medium">
                    {reports.filter(r => r.type === 'attendance').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Task Reports</span>
                  <span className="text-white font-medium">
                    {reports.filter(r => r.type === 'task').length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/70">Performance Reports</span>
                  <span className="text-white font-medium">
                    {reports.filter(r => r.type === 'performance').length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Tab */}
      {activeTab === 'attendance' && (
        <div className="space-y-6">
          <div className="glass-card">
            <h3 className="text-lg font-semibold text-white mb-4">Monthly Attendance Overview</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="present" stackId="a" fill="#10b981" name="Present" />
                <Bar dataKey="late" stackId="a" fill="#f59e0b" name="Late" />
                <Bar dataKey="half-day" stackId="a" fill="#f97316" name="Half Day" />
                <Bar dataKey="absent" stackId="a" fill="#ef4444" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Tasks Tab */}
      {activeTab === 'tasks' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card">
              <h3 className="text-lg font-semibold text-white mb-4">Tasks by Status</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={taskData.statusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${((percent as number) * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {taskData.statusData?.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-card">
              <h3 className="text-lg font-semibold text-white mb-4">Tasks by Priority</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={taskData.priorityData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent as number) * 100}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {taskData.priorityData?.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
