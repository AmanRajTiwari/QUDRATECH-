# QUDRATECH - Modern Collaboration Platform

A full-stack modern collaboration website built with React, Node.js, Express, and MongoDB.

## Features

- 🔐 **Secure Authentication** - JWT-based authentication with role-based access control
- 📊 **Dashboard** - Overview of tasks, attendance, announcements, and discussions
- 📋 **Task Management** - Kanban board for project management
- 💬 **Discussion Board** - Team communication and knowledge sharing
- 📅 **Attendance Tracking** - Daily attendance marking and history
- 📈 **Reports & Analytics** - Charts and insights for performance tracking
- 🎥 **Team Meet** - Video conferencing with WebRTC
- 📢 **Announcements** - Company-wide communications
- 🎨 **Modern UI** - Glassmorphism design with Tailwind CSS
- 📱 **Responsive** - Mobile and desktop optimized

## Tech Stack

### Frontend

- React 18 with TypeScript
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- Axios for API calls
- Socket.io client for real-time features
- PeerJS for WebRTC video calls
- Recharts for data visualization

### Backend

- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- Socket.io for real-time communication
- CORS for cross-origin requests

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance like MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd qudratech
   ```

2. **Environment Configuration**
   Copy the example environment file and configure it:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your MongoDB connection string and JWT secret:

   ```env
   MONGO_URI=mongodb://localhost:27017/qudratech
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   JWT_EXPIRE=30d
   PORT=5000
   NODE_ENV=development
   ```

3. **Quick Start**
   Run the automated setup script:

   ```bash
   .\start.bat
   ```

   This will:

   - Install backend dependencies
   - Start the backend server on http://localhost:5000
   - Install frontend dependencies
   - Start the frontend app on http://localhost:3000

### Manual Setup (Alternative)

1. **Backend Setup**

   ```bash
   cd server
   npm install
   npm run dev
   ```

2. **Frontend Setup** (in a new terminal)

   ```bash
   cd client
   npm install
   npm start
   ```

### First User Registration

Since demo data seeding has been removed, you'll need to register the first admin user:

1. Open http://localhost:3000
2. Click "Sign up" and create an admin account
3. The first user registered will automatically become an admin

### Verification Steps

After setup, verify the application is working correctly:

1. **Check MongoDB Connection**: Server should log "MongoDB connected successfully"
2. **Test Registration**: Create a new user account
3. **Test Login**: Login with the created account
4. **Verify Password Hashing**: Check MongoDB - passwords should be hashed (bcrypt)
5. **Test Protected Routes**: Try accessing dashboard without authentication
6. **Test Real-time Features**: Create a discussion and test live messaging

## Project Structure

```
qudratech/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utility functions
│   │   └── types/         # TypeScript types
│   └── package.json
├── server/                 # Express backend
│   ├── middleware/         # Express middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── server.js          # Main server file
│   ├── seed.js            # Database seeding
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/forgotpassword` - Request password reset

### Users

- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user

### Tasks

- `GET /api/tasks` - Get tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Attendance

- `GET /api/attendance/my` - Get user's attendance
- `POST /api/attendance` - Mark attendance
- `PUT /api/attendance/:id` - Update attendance

### Discussions

- `GET /api/discussions` - Get discussions
- `POST /api/discussions` - Create discussion
- `PUT /api/discussions/:id` - Update discussion
- `POST /api/discussions/:id/reply` - Add reply

### Announcements

- `GET /api/announcements` - Get announcements
- `POST /api/announcements` - Create announcement (Admin)
- `PUT /api/announcements/:id` - Update announcement

### Reports

- `GET /api/reports` - Get reports
- `POST /api/reports/attendance` - Generate attendance report
- `POST /api/reports/task` - Generate task report

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.
