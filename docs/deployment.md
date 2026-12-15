# Production Deployment Guide

## 1. Environment Variables

Set the following production environment variables for the backend (`backend/.env` or container env):

- `NODE_ENV=production`
- `PORT=4000`
- `MONGODB_URI=<your-mongodb-connection-string>`
- `JWT_SECRET=<at-least-32-character-random-secret>`
- `JWT_EXPIRES_IN=7d`
- `CORS_ORIGIN=<your-frontend-origin>`

## 2. Build Manually (Node.js)

```powershell
npm ci
npm run build
npm run start
```

Serve `frontend/dist/` via Nginx or a CDN with SPA fallback to `index.html` and `/api/` proxied to the backend.

## 3. Deploy with Docker Compose

```powershell
$env:JWT_SECRET="replace-with-strong-32-char-secret"
docker compose up --build -d
```

- Frontend + Nginx reverse proxy: `http://localhost:8080`
- Health check: `GET /api/health`
