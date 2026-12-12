# VirtualLab Architecture

VirtualLab is a TypeScript monorepo implementing an interactive Ohm's Law virtual physics laboratory tailored for Ethiopian secondary-school students.

## Monorepo Workspaces

```text
VirtualLab-1/
├── shared/     # @virtuallab/shared   — Zod schemas, TypeScript contracts, electrical bounds
├── frontend/   # @virtuallab/frontend — React + Vite + React Konva + Recharts SPA
├── backend/    # @virtuallab/backend  — Express + Mongoose + JWT REST API
└── docs/       # Architecture and setup documentation
```

## Key Architectural Decisions

1. **Client-Side Physics Engine (Zero Backend Latency)**
   All Ohm's Law calculations ($V = IR$, $I = V/R$, $R = V/I$), circuit topology validation, and $V$–$I$ linear regression run locally in the browser as pure TypeScript modules independent of React. This keeps real-time slider interactions responsive even on slow or intermittent internet connections.

2. **Shared Zod Contracts (`@virtuallab/shared`)**
   Authentication, electrical parameter bounds, measurement records, and experiment session schemas are defined once with Zod and imported by both `frontend` and `backend`.

3. **Backend Persistence (`@virtuallab/backend`)**
   Express serves REST endpoints backed by MongoDB via Mongoose (`UserModel`, `ExperimentSessionModel`, `BaseRepository`), secured with `helmet`, `cors`, `compression`, and centralized Zod-validated environment configuration (`backend/src/config/env.ts`).

4. **Accessibility & Low-Bandwidth Readiness**
   - CSS design tokens (`frontend/src/styles/tokens.css`) and responsive mobile-first layout.
   - Built-in support for `prefers-reduced-motion` and explicit `[data-reduced-motion="true"]`.
   - Localization-ready user profile schema supporting English (`en`), Amharic (`am`), and Afaan Oromo (`om`).
