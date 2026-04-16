# Docker Practice - Todo Application

A full-stack Todo application demonstrating Docker containerization, Docker Compose orchestration, and modern development workflows across multiple environments.

## 📋 Project Overview

This is a containerized full-stack application with:
- **Backend**: Node.js/Express server with MongoDB integration
- **Frontend**: React application with Vite build tool
- **Orchestration**: Docker Compose for development, staging, and production environments

## 🏗️ Project Structure

```
docker_prac/
├── backend/                    # Node.js Express server
│   ├── Dockerfile             # Backend container configuration
│   ├── server.js              # Express application entry point
│   ├── package.json           # Backend dependencies
│   ├── config/                # Configuration files (database connection)
│   ├── models/                # MongoDB models (Todo schema)
│   └── routes/                # API routes (todoRoutes)
│
├── frontend/                   # React application
│   ├── Dockerfile             # Development container
│   ├── Dockerfile.prod        # Production container
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.js         # Vite bundler configuration
│   ├── index.html             # HTML entry point
│   └── src/                   # React components and styles
│
├── docker-compose.yml         # Development environment setup
├── docker-compose.staging.yml # Staging environment setup
├── docker-compose.production.yml # Production environment setup
└── README.md                  # This file
```

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js, MongoDB
- **Frontend**: React, Vite, CSS
- **Containerization**: Docker, Docker Compose
- **Development Tools**: ESLint (frontend)

## 📋 Prerequisites

- Docker
- Docker Compose
- Git (optional, for version control)

## 🚀 Getting Started

### Development Environment
```bash
docker-compose up -d
```

### Staging Environment
```bash
docker-compose -f docker-compose.staging.yml up -d
```

### Production Environment
```bash
docker-compose -f docker-compose.production.yml up -d
```

## 📝 Environment Files

- **docker-compose.yml**: Development setup with hot-reload capabilities
- **docker-compose.staging.yml**: Staging environment for pre-production testing
- **docker-compose.production.yml**: Production-optimized configuration

## 🔄 Development Workflow

1. Frontend and backend containers automatically sync with local changes during development
2. API routes are available through the backend container
3. Frontend development server provides fast refresh with Vite

## 📦 Available Commands

Refer to individual `package.json` files in `frontend/` and `backend/` directories for available npm scripts.
