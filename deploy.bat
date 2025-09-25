@echo off
REM QUDRATECH Deployment Script for Windows
REM This script sets up the complete QUDRATECH application with Docker

setlocal enabledelayedexpansion

echo ============================================
echo    QUDRATECH COLLABORATION PLATFORM
echo ============================================
echo.

REM Function to print colored output
goto :main

:print_status
    echo [INFO] %~1
    goto :eof

:print_warning
    echo [WARNING] %~1
    goto :eof

:print_error
    echo [ERROR] %~1
    goto :eof

:print_header
    echo [DEPLOY] %~1
    goto :eof

:main
    call :print_header "Starting QUDRATECH deployment..."

    REM Check if Docker is installed
    call :print_header "Checking Docker installation..."

    docker --version >nul 2>&1
    if %errorlevel% neq 0 (
        call :print_error "Docker is not installed. Please install Docker Desktop first."
        echo Visit: https://docs.docker.com/get-docker/
        pause
        exit /b 1
    )

    docker-compose --version >nul 2>&1
    if %errorlevel% neq 0 (
        call :print_error "Docker Compose is not installed. Please install Docker Desktop first."
        echo Visit: https://docs.docker.com/get-docker/
        pause
        exit /b 1
    )

    call :print_status "Docker and Docker Compose are installed ✓"

    REM Check if ports are available
    call :print_header "Checking port availability..."

    set ports=27018 5000 3000
    for %%p in (%ports%) do (
        netstat -an | findstr :%%p | findstr LISTENING >nul
        if !errorlevel! equ 0 (
            call :print_warning "Port %%p is already in use. Please stop the service using it or change the port mapping in docker-compose.yml"
        )
    )

    REM Create environment files if they don't exist
    call :print_header "Setting up environment files..."

    if not exist server\.env (
        copy server\.env.example server\.env >nul
        call :print_status "Created server\.env from template"
    )

    if not exist client\.env.production (
        call :print_status "client\.env.production already exists"
    )

    REM Stop existing containers
    call :print_status "Stopping existing containers..."
    docker-compose down 2>nul

    REM Build and start services
    call :print_header "Building and starting services..."

    call :print_status "Building Docker images..."
    docker-compose build --no-cache

    call :print_status "Starting services..."
    docker-compose up -d

    call :print_status "Waiting for services to be ready..."
    timeout /t 10 /nobreak >nul

    REM Wait for MongoDB to be ready
    call :print_status "Waiting for MongoDB to initialize..."
    set timeout=60
    :mongodb_wait
    docker-compose exec -T mongodb mongosh --eval "db.adminCommand('ping')" >nul 2>&1
    if %errorlevel% neq 0 (
        set /a timeout-=1
        if !timeout! gtr 0 (
            timeout /t 1 /nobreak >nul
            goto :mongodb_wait
        ) else (
            call :print_error "MongoDB failed to start within 60 seconds"
            docker-compose down
            pause
            exit /b 1
        )
    )

    call :print_status "MongoDB is ready ✓"

    REM Wait for backend to be ready
    call :print_status "Waiting for backend to initialize..."
    set timeout=30
    :backend_wait
    curl -f http://localhost:5000/api/health >nul 2>&1
    if %errorlevel% neq 0 (
        set /a timeout-=1
        if !timeout! gtr 0 (
            timeout /t 1 /nobreak >nul
            goto :backend_wait
        ) else (
            call :print_error "Backend failed to start within 30 seconds"
            docker-compose down
            pause
            exit /b 1
        )
    )

    call :print_status "Backend is ready ✓"

    REM Wait for frontend to be ready
    call :print_status "Waiting for frontend to initialize..."
    set timeout=30
    :frontend_wait
    curl -f http://localhost:3000/health >nul 2>&1
    if %errorlevel% neq 0 (
        set /a timeout-=1
        if !timeout! gtr 0 (
            timeout /t 1 /nobreak >nul
            goto :frontend_wait
        ) else (
            call :print_error "Frontend failed to start within 30 seconds"
            docker-compose down
            pause
            exit /b 1
        )
    )

    call :print_status "Frontend is ready ✓"

    REM Seed the database
    call :print_header "Seeding database with sample data..."

    timeout /t 5 /nobreak >nul
    docker-compose exec -T backend npm run seed
    if %errorlevel% neq 0 (
        call :print_warning "Database seeding failed, but application should still work"
        echo You can seed the database later by running: docker-compose exec backend npm run seed
    ) else (
        call :print_status "Database seeded successfully ✓"
    )

    REM Show access information
    call :print_header "Deployment completed successfully!"
    echo.
    echo ============================================
    echo    APPLICATION ACCESS INFORMATION
    echo ============================================
    echo.
    echo 🌐 Frontend Application: http://localhost:3000
    echo 🔌 Backend API: http://localhost:5000
    echo 📊 API Health Check: http://localhost:5000/api/health
    echo 🗄️  MongoDB: localhost:27018
    echo.
    echo 📱 Sample Login Credentials:
    echo    Admin: admin@qudratech.com / admin123
    echo    Manager: john@qudratech.com / john123
    echo    Employee: sarah@qudratech.com / sarah123
    echo    Employee: mike@qudratech.com / mike123
    echo.
    echo 🐳 Docker Services:
    docker-compose ps
    echo.
    echo 📊 Service Logs:
    echo    Backend: docker-compose logs backend
    echo    Frontend: docker-compose logs frontend
    echo    MongoDB: docker-compose logs mongodb
    echo.
    echo 🛑 To stop all services: docker-compose down
    echo 🔄 To restart: deploy.bat
    echo.
    call :print_header "Deployment completed! Press any key to exit."

    pause >nul
    goto :eof
