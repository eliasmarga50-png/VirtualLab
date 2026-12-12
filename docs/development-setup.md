# Development Setup

## Prerequisites

- **Node.js**: v20+ (v24 recommended; see `.nvmrc`)
- **npm**: v10+
- **MongoDB**: Local MongoDB Community Server or MongoDB Atlas connection string

## 1. Install Dependencies

```powershell
npm install
```

## 2. Configure Environment Variables

Copy the example environment files:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Update `backend/.env` with your `MONGODB_URI` and a custom `JWT_SECRET` for non-development environments.

## 3. Build Shared Contracts

```powershell
npm run build --workspace=@virtuallab/shared
```

## 4. Run Development Servers

Start the backend API (`http://localhost:4000`) and frontend dev server (`http://localhost:5173`) in separate terminals:

```powershell
npm run dev --workspace=@virtuallab/backend
npm run dev --workspace=@virtuallab/frontend
```

## 5. Verification Commands

| Command                | Purpose                                                  |
| ---------------------- | -------------------------------------------------------- |
| `npm run typecheck`    | Run strict TypeScript checks across all workspaces       |
| `npm run lint`         | Run ESLint across all TypeScript/TSX files               |
| `npm run format:check` | Verify Prettier formatting                               |
| `npm run test`         | Run Vitest suites in `shared`, `backend`, and `frontend` |
| `npm run build`        | Build `shared`, `backend`, and `frontend` for production |
