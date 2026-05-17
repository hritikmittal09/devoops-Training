# DevOps Training Project

A comprehensive DevOps training project demonstrating containerization, orchestration, and modern deployment practices.

## Project Structure

```
├── frontend/                 # React + TypeScript frontend (Vite)
│   ├── src/
│   ├── public/
│   ├── Dockerfile           # Frontend container image
│   ├── compose.yaml         # Docker Compose configuration
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
├── k8s/                      # Kubernetes configurations
│   ├── deploy.yaml          # K8s deployment manifests
│   ├── pod.yaml             # Pod definitions
│   ├── test-express-app/    # Test Express application
│   │   ├── Dockerfile
│   │   ├── compose.yaml
│   │   ├── deploy.yaml
│   │   ├── package.json
│   │   └── index.js
│   └── multi-conter-app/    # Multi-container setup examples
├── dashboard-admin.yaml      # Dashboard configuration
└── dashboadurl.txt          # Dashboard URL reference
```

## Prerequisites

- Node.js 16+ (for frontend development)
- Docker and Docker Compose
- Kubernetes cluster access (for k8s deployments)
- Git

## Getting Started

### Frontend Development

```bash
cd frontend
npm install
npm run dev
```

The development server will start at `http://localhost:5173`

### Frontend Production Build

```bash
cd frontend
npm install
npm run build
npm run preview
```

## Docker Setup

### Build Frontend Image

```bash
cd frontend
docker build -t frontend:latest .
```

### Using Docker Compose

```bash
cd frontend
docker-compose up -d
```

### Test Express App

```bash
cd k8s/test-express-app
docker-compose up -d
```

## Kubernetes Deployment

### Deploy to Kubernetes

```bash
kubectl apply -f k8s/deploy.yaml
kubectl apply -f k8s/pod.yaml
```

### Check Deployment Status

```bash
kubectl get pods
kubectl get deployments
kubectl logs <pod-name>
```

### Access Dashboard

Refer to `dashboard-admin.yaml` for dashboard configurations and `dashboadurl.txt` for the dashboard URL.

## Development

### Frontend Technology Stack

- React 18+
- TypeScript
- Vite (build tool)
- ESLint (code linting)

### Backend (Test App)

- Express.js
- Node.js

## Contributing

1. Create a feature branch
2. Make your changes
3. Test locally with Docker/Docker Compose
4. Push to the repository


