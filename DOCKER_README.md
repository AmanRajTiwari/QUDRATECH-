# 🐳 QUDRATECH Docker Deployment

This guide provides comprehensive instructions for deploying QUDRATECH using Docker, giving you a complete production-like environment running locally.

## 📋 Prerequisites

- **Docker Desktop** (or Docker Engine + Docker Compose)
- **Git** (for cloning the repository)
- **At least 4GB RAM** (recommended)
- **10GB free disk space** (for Docker images and volumes)

### Install Docker Desktop

**Windows:**

1. Download from: https://docs.docker.com/desktop/install/windows-install/
2. Follow the installation wizard
3. Start Docker Desktop from the system tray

**macOS:**

1. Download from: https://docs.docker.com/desktop/install/mac-install/
2. Drag Docker to Applications folder
3. Start Docker Desktop

**Linux:**

```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# CentOS/RHEL
sudo dnf install docker docker-compose
sudo systemctl enable docker
sudo systemctl start docker
```

## 🚀 Quick Start

### Option 1: Using the Deployment Script (Recommended)

**Linux/macOS:**

```bash
./deploy.sh
```

**Windows:**

```cmd
deploy.bat
```

This script will automatically:

- ✅ Check Docker installation
- ✅ Verify port availability
- ✅ Build Docker images
- ✅ Start all services
- ✅ Wait for services to be ready
- ✅ Seed the database with sample data
- ✅ Display access information

### Option 2: Manual Deployment

```bash
# 1. Build and start services
docker-compose build --no-cache
docker-compose up -d

# 2. Wait for services to start (about 30-60 seconds)
# 3. Seed the database
docker-compose exec backend npm run seed

# 4. Check service status
docker-compose ps
```

## 🌐 Access Information

After successful deployment, you can access:

| Service         | URL                              | Description      |
| --------------- | -------------------------------- | ---------------- |
| **Frontend**    | http://localhost:3000            | Main application |
| **Backend API** | http://localhost:5000            | REST API         |
| **API Health**  | http://localhost:5000/api/health | Health check     |
| **MongoDB**     | localhost:27017                  | Database         |

## 📱 Sample Login Credentials

| Role         | Email               | Password |
| ------------ | ------------------- | -------- |
| **Admin**    | admin@qudratech.com | admin123 |
| **Manager**  | john@qudratech.com  | john123  |
| **Employee** | sarah@qudratech.com | sarah123 |
| **Employee** | mike@qudratech.com  | mike123  |

## 🛠️ Docker Services Overview

### 1. MongoDB Database

- **Image**: mongo:7.0
- **Port**: 27017
- **Data**: Persistent volume storage
- **Features**: Automatic seeding with sample data

### 2. Backend API Server

- **Image**: Custom Node.js application
- **Port**: 5000
- **Features**:
  - Express.js server
  - Socket.io for real-time features
  - JWT authentication
  - CORS enabled
  - Health check endpoint
  - Graceful shutdown

### 3. Frontend Application

- **Image**: Custom React application with Nginx
- **Port**: 3000
- **Features**:
  - Nginx web server
  - Gzip compression
  - Security headers
  - Client-side routing support
  - Static asset caching

## 📊 Monitoring & Management

### View Service Logs

```bash
# All services
docker-compose logs

# Specific service
docker-compose logs backend
docker-compose logs frontend
docker-compose logs mongodb

# Follow logs in real-time
docker-compose logs -f backend
```

### Check Service Status

```bash
# View running containers
docker-compose ps

# Check container health
docker-compose exec backend npm run healthcheck
curl http://localhost:3000/health
```

### Access Container Shells

```bash
# Backend container
docker-compose exec backend sh

# Frontend container
docker-compose exec frontend sh

# MongoDB container
docker-compose exec mongodb mongosh
```

## 🔧 Configuration

### Environment Variables

**Backend (.env):**

```env
NODE_ENV=production
MONGODB_URI=mongodb://admin:password@mongodb:27017/qudratech
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=30d
PORT=5000
ALLOWED_ORIGINS=http://localhost:3000
```

**Frontend (Build Args):**

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### Port Configuration

To change default ports, edit `docker-compose.yml`:

```yaml
services:
  mongodb:
    ports:
      - "27018:27017" # Change external port

  backend:
    ports:
      - "5001:5000" # Change external port

  frontend:
    ports:
      - "3001:80" # Change external port
```

## 🗄️ Database Management

### Access MongoDB

```bash
# Connect to MongoDB shell
docker-compose exec mongodb mongosh -u admin -p qudratech123

# View databases
show dbs

# Use QUDRATECH database
use qudratech

# View collections
show collections

# View sample data
db.users.find().limit(5)
db.tasks.find().limit(5)
```

### Backup Database

```bash
# Create backup
docker-compose exec mongodb mongodump --db qudratech --out /data/backup

# Copy backup to host
docker cp $(docker-compose ps -q mongodb):/data/backup ./mongodb_backup

# Restore backup
docker-compose exec -T mongodb mongorestore --db qudratech /data/backup/qudratech
```

## 🔄 Maintenance Commands

### Restart Services

```bash
# Restart all services
docker-compose restart

# Restart specific service
docker-compose restart backend
docker-compose restart frontend
```

### Rebuild Services

```bash
# Rebuild all services
docker-compose build --no-cache

# Rebuild specific service
docker-compose build --no-cache backend
```

### Update Application

```bash
# Pull latest changes
git pull origin main

# Rebuild and restart
docker-compose down
docker-compose build --no-cache
docker-compose up -d
```

## 🐛 Troubleshooting

### Common Issues

**1. Port Already in Use**

```bash
# Find what's using the port
netstat -an | findstr :3000  # Windows
lsof -i :3000                # Linux/macOS

# Stop the conflicting service
docker-compose down
# Or change ports in docker-compose.yml
```

**2. Services Won't Start**

```bash
# Check logs
docker-compose logs

# Clean up and restart
docker-compose down -v  # Remove volumes
docker system prune -f  # Clean up Docker
docker-compose up -d --build
```

**3. Database Connection Issues**

```bash
# Check MongoDB logs
docker-compose logs mongodb

# Restart MongoDB
docker-compose restart mongodb

# Reset database
docker-compose down -v
docker-compose up -d
```

**4. Frontend Not Loading**

```bash
# Check if backend is running
curl http://localhost:5000/api/health

# Check frontend logs
docker-compose logs frontend

# Rebuild frontend
docker-compose build --no-cache frontend
```

### Health Checks

```bash
# Test backend health
curl http://localhost:5000/api/health

# Test frontend health
curl http://localhost:3000/health

# Test database connection
docker-compose exec backend node -e "require('mongoose').connect(process.env.MONGODB_URI).then(() => console.log('DB Connected')).catch(console.error)"
```

## 📈 Performance Optimization

### Resource Limits

Add resource limits to `docker-compose.yml`:

```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: "0.50"
          memory: 512M
        reservations:
          cpus: "0.25"
          memory: 256M

  frontend:
    deploy:
      resources:
        limits:
          cpus: "0.25"
          memory: 256M
        reservations:
          cpus: "0.10"
          memory: 128M
```

### Volume Optimization

```bash
# Clean up unused volumes
docker volume prune

# Check disk usage
docker system df

# Clean up everything
docker system prune -a --volumes
```

## 🔒 Security Considerations

### Production Deployment

**DO NOT use in production without modifications:**

1. **Change Default Passwords**

   - Update MongoDB credentials
   - Change JWT secret
   - Use strong passwords

2. **Network Security**

   - Use Docker networks properly
   - Implement firewall rules
   - Use HTTPS in production

3. **Environment Variables**
   - Never commit secrets to version control
   - Use Docker secrets in production
   - Rotate credentials regularly

### Best Practices

- ✅ Use official base images
- ✅ Run containers as non-root users
- ✅ Implement health checks
- ✅ Use resource limits
- ✅ Keep images updated
- ❌ Don't run as root
- ❌ Don't expose unnecessary ports
- ❌ Don't use default passwords

## 📞 Getting Help

### Useful Commands

```bash
# View all Docker commands help
docker-compose --help

# View logs with timestamps
docker-compose logs -t

# Execute commands in containers
docker-compose exec backend npm run seed

# Scale services
docker-compose up -d --scale frontend=2
```

### Common Docker Commands

```bash
# List running containers
docker ps

# List all containers
docker ps -a

# Remove stopped containers
docker container prune

# Remove unused images
docker image prune

# Remove unused volumes
docker volume prune
```

## 🎉 Success Checklist

- [ ] Docker Desktop is running
- [ ] All services are up (`docker-compose ps`)
- [ ] Frontend loads at http://localhost:3000
- [ ] Backend API responds at http://localhost:5000/api/health
- [ ] Can login with sample credentials
- [ ] Real-time features work (discussions, notifications)
- [ ] Database is seeded with sample data

## 🚀 Next Steps

1. **Test all features** - Login, create tasks, discussions, etc.
2. **Customize configuration** - Update environment variables
3. **Add your data** - Replace sample data with real users
4. **Set up backups** - Configure database backup strategy
5. **Deploy to production** - Use Railway/Vercel for cloud deployment

---

**Happy collaborating with QUDRATECH! 🎊**
