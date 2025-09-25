#!/bin/bash

echo "============================================"
echo "   QUDRATECH COLLABORATION PLATFORM"
echo "============================================"
echo ""

echo "Starting QUDRATECH Application..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running (basic check)
if ! pgrep mongod > /dev/null; then
    echo "Warning: MongoDB doesn't appear to be running."
    echo "Please start MongoDB service or ensure it's running."
    echo "On macOS: brew services start mongodb/brew/mongodb-community"
    echo "On Ubuntu: sudo systemctl start mongod"
    echo ""
fi

echo "Step 1: Installing backend dependencies..."
cd server
if npm install; then
    echo "Backend dependencies installed successfully!"
else
    echo "Error: Failed to install backend dependencies"
    exit 1
fi
echo ""

echo "Step 2: Seeding database with sample data..."
if npm run seed; then
    echo "Database seeded successfully!"
else
    echo "Error: Failed to seed database"
    exit 1
fi
echo ""

echo "Step 3: Starting backend server..."
npm run dev &
BACKEND_PID=$!
sleep 3
echo "Backend server started on http://localhost:5000 (PID: $BACKEND_PID)"
echo ""

echo "Step 4: Installing frontend dependencies..."
cd ../client
if npm install; then
    echo "Frontend dependencies installed successfully!"
else
    echo "Error: Failed to install frontend dependencies"
    exit 1
fi
echo ""

echo "Step 5: Starting frontend application..."
npm start &
FRONTEND_PID=$!
sleep 3
echo "Frontend application started on http://localhost:3000 (PID: $FRONTEND_PID)"
echo ""

echo "============================================"
echo "   APPLICATION STARTUP COMPLETE!"
echo "============================================"
echo ""
echo "Backend API: http://localhost:5000"
echo "Frontend App: http://localhost:3000"
echo ""
echo "Sample Login Credentials:"
echo "Admin: admin@qudratech.com / admin123"
echo "Manager: john@qudratech.com / john123"
echo "Employee: sarah@qudratech.com / sarah123"
echo "Employee: mike@qudratech.com / mike123"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for user interrupt
trap "echo 'Stopping services...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
