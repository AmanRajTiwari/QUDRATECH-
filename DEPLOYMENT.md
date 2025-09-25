# QUDRATECH Deployment Guide

This guide provides step-by-step instructions for deploying the QUDRATECH collaboration platform to production.

## 🚀 Quick Deployment Options

### Option 1: Railway + Vercel (Recommended)

- **Backend**: Railway (free tier available)
- **Frontend**: Vercel (free tier available)
- **Database**: MongoDB Atlas (free tier available)

### Option 2: Render + Netlify

- **Backend**: Render (free tier available)
- **Frontend**: Netlify (free tier available)
- **Database**: MongoDB Atlas (free tier available)

## 📋 Prerequisites

1. **GitHub Account**: Repository for your code
2. **MongoDB Atlas Account**: Cloud database
3. **Railway Account**: For backend deployment
4. **Vercel Account**: For frontend deployment

## 🗄️ Step 1: Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account**

   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for a free account
   - Create a new cluster (free tier)

2. **Configure Database Access**

   - Go to "Database Access" in Atlas dashboard
   - Add a new database user with read/write permissions
   - Note down the username and password

3. **Set up Network Access**

   - Go to "Network Access"
   - Add IP whitelist: `0.0.0.0/0` (for all IPs) or specific IPs

4. **Get Connection String**
   - Go to "Clusters" → "Connect" → "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password

## 🚂 Step 2: Backend Deployment (Railway)

1. **Connect Railway to GitHub**

   - Go to [Railway](https://railway.app/)
   - Sign up with GitHub
   - Connect your QUDRATECH repository

2. **Deploy Backend**

   - Railway will automatically detect your Node.js app
   - It will use the `railway.json` configuration
   - Wait for deployment to complete

3. **Set Environment Variables in Railway**

   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   JWT_EXPIRE=30d
   ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
   PORT=5000
   ```

4. **Get Backend URL**
   - After deployment, Railway will provide a URL like `https://your-app.railway.app`
   - Note this URL for frontend configuration

## 🎨 Step 3: Frontend Deployment (Vercel)

1. **Connect Vercel to GitHub**

   - Go to [Vercel](https://vercel.com/)
   - Sign up with GitHub
   - Import your QUDRATECH repository

2. **Configure Build Settings**

   - Vercel will automatically detect React app
   - Build Command: `npm run build`
   - Output Directory: `build`
   - Install Command: `npm install`

3. **Set Environment Variables in Vercel**

   ```
   REACT_APP_API_URL=https://your-backend-domain.railway.app/api
   REACT_APP_SOCKET_URL=https://your-backend-domain.railway.app
   REACT_APP_ENVIRONMENT=production
   ```

4. **Deploy Frontend**
   - Click "Deploy" button
   - Wait for deployment to complete
   - Get your frontend URL (e.g., `https://your-app.vercel.app`)

## 🔧 Step 4: Update Production URLs

1. **Update Backend CORS Settings**

   - In Railway dashboard, update `ALLOWED_ORIGINS` to include your Vercel URL
   - Example: `https://your-app.vercel.app,https://www.your-app.vercel.app`

2. **Update Frontend API URL**
   - In Vercel dashboard, ensure `REACT_APP_API_URL` points to your Railway backend

## 🌐 Step 5: Custom Domain (Optional)

### For Vercel (Frontend)

1. Go to your Vercel project dashboard
2. Go to "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### For Railway (Backend)

1. Go to your Railway project dashboard
2. Go to "Settings" → "Custom Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

## 🔒 Step 6: Security Configuration

1. **Update JWT Secret**

   - Use a strong, random JWT secret in production
   - Generate with: `openssl rand -base64 32`

2. **Database Security**

   - Use strong database password
   - Consider using MongoDB Atlas IP whitelist
   - Enable database encryption at rest

3. **HTTPS Enforcement**
   - Both Railway and Vercel provide free SSL certificates
   - Ensure all API calls use HTTPS

## 🧪 Step 7: Testing Production Deployment

1. **Test API Endpoints**

   ```bash
   curl https://your-backend-domain.railway.app/api/health
   ```

2. **Test Frontend**

   - Open your frontend URL in browser
   - Test registration and login
   - Test real-time features (discussions, notifications)

3. **Test Database Connection**
   - Create a test user
   - Verify data persistence
   - Test file uploads if applicable

## 📊 Step 8: Monitoring & Logs

### Railway Logs

- Go to Railway dashboard → Your service → "Logs"
- Monitor for errors and performance issues

### Vercel Logs

- Go to Vercel dashboard → Your project → "Functions" → "Logs"
- Monitor frontend errors and performance

### MongoDB Atlas Monitoring

- Use Atlas dashboard for database monitoring
- Set up alerts for performance issues

## 🔄 Step 9: Continuous Deployment

Both Railway and Vercel automatically deploy when you push to your main branch:

1. **Make changes to your code**
2. **Commit and push to GitHub**
3. **Railway and Vercel will automatically redeploy**
4. **Monitor deployment logs for any issues**

## 🛠️ Troubleshooting

### Common Issues

1. **CORS Errors**

   - Ensure `ALLOWED_ORIGINS` includes your frontend domain
   - Check both HTTP and HTTPS versions

2. **Database Connection Issues**

   - Verify MongoDB Atlas connection string
   - Check database username/password
   - Ensure IP whitelist allows Railway IPs

3. **Build Failures**

   - Check Node.js version compatibility
   - Verify all dependencies are installed
   - Check for missing environment variables

4. **Socket.io Connection Issues**
   - Ensure Socket.io CORS is configured correctly
   - Check if WebSocket connections are allowed

### Getting Help

- Check Railway/Vercel documentation
- Review deployment logs
- Test with simple curl requests
- Verify environment variables are set correctly

## 📝 Environment Variables Reference

### Backend (Railway)

```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRE=30d
ALLOWED_ORIGINS=https://your-frontend-domain.vercel.app
PORT=5000
```

### Frontend (Vercel)

```env
REACT_APP_API_URL=https://your-backend-domain.railway.app/api
REACT_APP_SOCKET_URL=https://your-backend-domain.railway.app
REACT_APP_ENVIRONMENT=production
```

## 🎉 Deployment Complete!

Your QUDRATECH collaboration platform is now live! Users can access it at your custom domain or the provided Railway/Vercel URLs.

**Next Steps:**

- Set up custom domain (optional)
- Configure email notifications (optional)
- Set up backup strategies
- Monitor performance and usage
- Plan for scaling as your user base grows
