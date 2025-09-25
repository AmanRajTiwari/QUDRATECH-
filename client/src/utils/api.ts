import axios from 'axios';
import { ApiResponse, LoginCredentials, RegisterData, User, Attendance, Task, Discussion, Announcement, Report } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: LoginCredentials): Promise<{ data: ApiResponse<{ user: User; token: string }> }> =>
    api.post('/auth/login', credentials),

  register: (data: RegisterData): Promise<{ data: ApiResponse<{ user: User; token: string }> }> =>
    api.post('/auth/register', data),

  getMe: (): Promise<{ data: ApiResponse<{ user: User }> }> =>
    api.get('/auth/me'),

  forgotPassword: (email: string): Promise<ApiResponse<any>> =>
    api.post('/auth/forgotpassword', { email }),

  resetPassword: (token: string, password: string): Promise<ApiResponse<any>> =>
    api.put(`/auth/resetpassword/${token}`, { password }),

  updatePassword: (data: { currentPassword: string; newPassword: string }): Promise<ApiResponse<any>> =>
    api.put('/auth/updatepassword', data),
};

// Users API
export const usersAPI = {
  getUsers: (): Promise<{ data: ApiResponse<User[]> }> =>
    api.get('/users'),

  getUser: (id: string): Promise<{ data: ApiResponse<User> }> =>
    api.get(`/users/${id}`),

  updateUser: (id: string, data: Partial<User>): Promise<{ data: ApiResponse<User> }> =>
    api.put(`/users/${id}`, data),

  deleteUser: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.delete(`/users/${id}`),
};

// Attendance API
export const attendanceAPI = {
  getAttendance: (params?: any): Promise<{ data: ApiResponse<Attendance[]> }> =>
    api.get('/attendance', { params }),

  getMyAttendance: (params?: any): Promise<{ data: ApiResponse<Attendance[]> }> =>
    api.get('/attendance/my', { params }),

  markAttendance: (data: Partial<Attendance>): Promise<{ data: ApiResponse<Attendance> }> =>
    api.post('/attendance', data),

  updateAttendance: (id: string, data: Partial<Attendance>): Promise<{ data: ApiResponse<Attendance> }> =>
    api.put(`/attendance/${id}`, data),

  approveAttendance: (id: string): Promise<{ data: ApiResponse<Attendance> }> =>
    api.put(`/attendance/${id}/approve`),

  deleteAttendance: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.delete(`/attendance/${id}`),
};

// Tasks API
export const tasksAPI = {
  getTasks: (params?: any): Promise<{ data: ApiResponse<Task[]> }> =>
    api.get('/tasks', { params }),

  getTask: (id: string): Promise<{ data: ApiResponse<Task> }> =>
    api.get(`/tasks/${id}`),

  createTask: (data: Partial<Task>): Promise<{ data: ApiResponse<Task> }> =>
    api.post('/tasks', data),

  updateTask: (id: string, data: Partial<Task>): Promise<{ data: ApiResponse<Task> }> =>
    api.put(`/tasks/${id}`, data),

  deleteTask: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.delete(`/tasks/${id}`),

  addComment: (id: string, content: string): Promise<{ data: ApiResponse<any> }> =>
    api.post(`/tasks/${id}/comment`, { content }),

  archiveTask: (id: string): Promise<{ data: ApiResponse<Task> }> =>
    api.put(`/tasks/${id}/archive`),
};

// Discussions API
export const discussionsAPI = {
  getDiscussions: (params?: any): Promise<{ data: ApiResponse<Discussion[]> }> =>
    api.get('/discussions', { params }),

  getDiscussion: (id: string): Promise<{ data: ApiResponse<Discussion> }> =>
    api.get(`/discussions/${id}`),

  createDiscussion: (data: Partial<Discussion>): Promise<{ data: ApiResponse<Discussion> }> =>
    api.post('/discussions', data),

  updateDiscussion: (id: string, data: Partial<Discussion>): Promise<{ data: ApiResponse<Discussion> }> =>
    api.put(`/discussions/${id}`, data),

  deleteDiscussion: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.delete(`/discussions/${id}`),

  likeDiscussion: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.put(`/discussions/${id}/like`),

  addReply: (id: string, content: string): Promise<{ data: ApiResponse<any> }> =>
    api.post(`/discussions/${id}/reply`, { content }),

  likeReply: (id: string, replyId: string): Promise<{ data: ApiResponse<any> }> =>
    api.put(`/discussions/${id}/reply/${replyId}/like`),
};

// Announcements API
export const announcementsAPI = {
  getAnnouncements: (params?: any): Promise<{ data: ApiResponse<Announcement[]> }> =>
    api.get('/announcements', { params }),

  getAnnouncement: (id: string): Promise<{ data: ApiResponse<Announcement> }> =>
    api.get(`/announcements/${id}`),

  createAnnouncement: (data: Partial<Announcement>): Promise<{ data: ApiResponse<Announcement> }> =>
    api.post('/announcements', data),

  updateAnnouncement: (id: string, data: Partial<Announcement>): Promise<{ data: ApiResponse<Announcement> }> =>
    api.put(`/announcements/${id}`, data),

  deleteAnnouncement: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.delete(`/announcements/${id}`),

  likeAnnouncement: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.put(`/announcements/${id}/like`),

  addComment: (id: string, content: string): Promise<{ data: ApiResponse<any> }> =>
    api.post(`/announcements/${id}/comment`, { content }),

  getStats: (): Promise<{ data: ApiResponse<any> }> =>
    api.get('/announcements/stats/overview'),
};

// Reports API
export const reportsAPI = {
  getReports: (params?: any): Promise<{ data: ApiResponse<Report[]> }> =>
    api.get('/reports', { params }),

  getReport: (id: string): Promise<{ data: ApiResponse<Report> }> =>
    api.get(`/reports/${id}`),

  createAttendanceReport: (data: any): Promise<{ data: ApiResponse<Report> }> =>
    api.post('/reports/attendance', data),

  createTaskReport: (data: any): Promise<{ data: ApiResponse<Report> }> =>
    api.post('/reports/task', data),

  updateReport: (id: string, data: Partial<Report>): Promise<{ data: ApiResponse<Report> }> =>
    api.put(`/reports/${id}`, data),

  deleteReport: (id: string): Promise<{ data: ApiResponse<any> }> =>
    api.delete(`/reports/${id}`),
};

export default api;
