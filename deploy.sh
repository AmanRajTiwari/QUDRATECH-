#!/bin/bash

# QUDRATECH Deployment Script
# This script sets up the complete QUDRATECH application with Docker

set -e

echo "============================================"
echo "   QUDRATECH COLLABORATION PLATFORM"
echo "============================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}[DEPLOY]${NC} $1"
}

# Check if Docker is installed
check_docker() {
    print_header "Checking Docker installation..."

    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed. Please install Docker first."
        echo "Visit: https://docs.docker.com/get-docker/"
        exit 1
    fi

    if ! command -v docker-compose &> /dev/null; then
        print_error "Docker Compose is not installed. Please install Docker Compose first."
        echo "Visit: https://docs.docker.com/compose/install/"
        exit 1
    fi

    print_status "Docker and Docker Compose are installed ✓"
}

# Check if ports are available
check_ports() {
    print_header "Checking port availability..."

    ports=(27017 5000 3000)

    for port in "${ports[@]}"; do
        if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null; then
            print_warning "Port $port is already in use. Please stop the service using it or change the port mapping in docker-compose.yml"
        fi
    done
}

# Create environment files if they don't exist
setup_env_files() {
    print_header "Setting up environment files..."

    # Backend environment file
    if [ ! -f server/.env ]; then
        cp server/.env.example server/.env
        print_status "Created server/.env from template"
    fi

    # Frontend environment file
    if [ ! -f client/.env.production ]; then
        print_status "client/.env.production already exists"
    fi
}

# Build and start services
start_services() {
    print_header "Building and starting services..."

    # Stop existing containers
    print_status "Stopping existing containers..."
    docker-compose down 2>/dev/null || true

    # Build and start services
    print_status "Building Docker images..."
    docker-compose build --no-cache

    print_status "Starting services..."
    docker-compose up -d

    print_status "Waiting for services to be ready..."
    sleep 10

    # Wait for MongoDB to be ready
    print_status "Waiting for MongoDB to initialize..."
    timeout=60
    while [ $timeout -gt 0 ]; do
        if docker-compose exec -T mongodb mongosh --eval "db.adminCommand('ping')" &>/dev/null; then
            break
        fi
        timeout=$((timeout-1))
        sleep 1
    done

    if [ $timeout -le 0 ]; then
        print_error "MongoDB failed to start within 60 seconds"
        exit 1
    fi

    print_status "MongoDB is ready ✓"

    # Wait for backend to be ready
    print_status "Waiting for backend to initialize..."
    timeout=30
    while [ $timeout -gt 0 ]; do
        if curl -f http://localhost:5000/api/health &>/dev/null; then
            break
        fi
        timeout=$((timeout-1))
        sleep 1
    done

    if [ $timeout -le 0 ]; then
        print_error "Backend failed to start within 30 seconds"
        exit 1
    fi

    print_status "Backend is ready ✓"

    # Wait for frontend to be ready
    print_status "Waiting for frontend to initialize..."
    timeout=30
    while [ $timeout -gt 0 ]; do
        if curl -f http://localhost:3000/health &>/dev/null; then
            break
        fi
        timeout=$((timeout-1))
        sleep 1
    done

    if [ $timeout -le 0 ]; then
        print_error "Frontend failed to start within 30 seconds"
        exit 1
    fi

    print_status "Frontend is ready ✓"
}

# Seed the database
seed_database() {
    print_header "Seeding database with sample data..."

    # Wait a bit more for backend to be fully ready
    sleep 5

    if docker-compose exec -T backend npm run seed; then
        print_status "Database seeded successfully ✓"
    else
        print_warning "Database seeding failed, but application should still work"
        print_status "You can seed the database later by running: docker-compose exec backend npm run seed"
    fi
}

# Show access information
show_access_info() {
    print_header "Deployment completed successfully!"
    echo ""
    echo "============================================"
    echo "   APPLICATION ACCESS INFORMATION"
    echo "============================================"
    echo ""
    echo "🌐 Frontend Application: http://localhost:3000"
    echo "🔌 Backend API: http://localhost:5000"
    echo "📊 API Health Check: http://localhost:5000/api/health"
    echo "🗄️  MongoDB: localhost:27017"
    echo ""
    echo "📱 Sample Login Credentials:"
    echo "   Admin: admin@qudratech.com / admin123"
    echo "   Manager: john@qudratech.com / john123"
    echo "   Employee: sarah@qudratech.com / sarah123"
    echo "   Employee: mike@qudratech.com / mike123"
    echo ""
    echo "🐳 Docker Services:"
    docker-compose ps
    echo ""
    echo "📊 Service Logs:"
    echo "   Backend: docker-compose logs backend"
    echo "   Frontend: docker-compose logs frontend"
    echo "   MongoDB: docker-compose logs mongodb"
    echo ""
    echo "🛑 To stop all services: docker-compose down"
    echo "🔄 To restart: ./deploy.sh"
    echo ""
}

# Cleanup function
cleanup() {
    print_header "Shutting down services..."
    docker-compose down
    print_status "All services stopped ✓"
    exit 0
}

# Main deployment process
main() {
    print_header "Starting QUDRATECH deployment..."

    # Trap SIGINT (Ctrl+C) to cleanup
    trap cleanup INT

    check_docker
    check_ports
    setup_env_files
    start_services
    seed_database
    show_access_info

    print_header "Deployment completed! Press Ctrl+C to stop all services."

    # Wait for user interrupt
    wait
}

# Run main function
main "$@"
