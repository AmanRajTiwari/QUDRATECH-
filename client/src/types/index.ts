export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'employee';
  department?: string;
  position?: string;
  avatar?: string;
  lastLogin?: Date;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: 'admin' | 'manager' | 'employee';
  department?: string;
  position?: string;
}

export interface Attendance {
  _id: string;
  userId: string;
  date: string;
  status: 'present' | 'absent' | 'late' | 'half-day';
  checkInTime?: string;
  checkOutTime?: string;
  workingHours?: number;
  notes?: string;
  location?: string;
  isApproved?: boolean;
  approvedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  _id: string;
  title: string;
  description?: string;
  assignedTo: User;
  assignedBy: User;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  dueDate?: string;
  completedDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  tags?: string[];
  comments?: TaskComment[];
  isArchived?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TaskComment {
  userId: User;
  content: string;
  createdAt: string;
}

export interface Discussion {
  _id: string;
  userId: User;
  title: string;
  content: string;
  category: 'general' | 'project' | 'announcement' | 'help' | 'feedback';
  tags?: string[];
  likes: string[];
  replies: DiscussionReply[];
  isPinned?: boolean;
  isLocked?: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface DiscussionReply {
  _id: string;
  userId: User;
  content: string;
  likes: string[];
  createdAt: string;
}

export interface Announcement {
  _id: string;
  title: string;
  content: string;
  author: User;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: 'general' | 'policy' | 'event' | 'system' | 'holiday';
  targetAudience: 'all' | 'employees' | 'managers' | 'admins' | 'department';
  department?: string;
  isPublished: boolean;
  publishDate: string;
  expiryDate?: string;
  isPinned?: boolean;
  readBy: { userId: string; readAt: string }[];
  likes: string[];
  comments: AnnouncementComment[];
  createdAt: string;
  updatedAt: string;
}

export interface AnnouncementComment {
  userId: User;
  content: string;
  createdAt: string;
}

export interface Report {
  _id: string;
  userId: string;
  title: string;
  type: 'attendance' | 'task' | 'performance' | 'activity' | 'custom';
  description?: string;
  data: any;
  dateRange: {
    startDate: string;
    endDate: string;
  };
  filters?: any;
  generatedBy: User;
  isPublic?: boolean;
  sharedWith?: string[];
  format: 'chart' | 'table' | 'summary';
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
  total?: number;
  pages?: number;
  currentPage?: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface FilterParams {
  search?: string;
  category?: string;
  status?: string;
  priority?: string;
  userId?: string;
  startDate?: string;
  endDate?: string;
}
