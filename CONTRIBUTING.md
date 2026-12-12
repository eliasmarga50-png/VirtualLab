# VirtualLab Development Conventions

This document establishes repository conventions for **VirtualLab — Ohm's Law Virtual Physics Laboratory**.

## Commit Message Convention

All commits follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```text
<type>(<scope>): <short imperative description>
```

### Types

- `feat`: A new feature or capability
- `fix`: A bug fix
- `chore`: Tooling, repository setup, or maintenance
- `docs`: Documentation changes
- `test`: Adding or updating tests
- `refactor`: Code restructuring without behavior changes
- `style`: Formatting or CSS/UI styling updates

### Common Scopes

- `repo`: Root repository, workspace, and tooling
- `shared`: Shared TypeScript contracts and Zod schemas
- `frontend`: React + Vite client application
- `backend`: Express + MongoDB API server
- `physics`: Pure physics simulation engine
- `circuit`: Interactive React Konva circuit builder
- `ohms-law`: Ohm's Law experiment features and controls
- `i18n`: Localization (English, Amharic, Afaan Oromo)
- `assessment`: Quizzes, predictions, and progress tracking

## Engineering Principles

1. **Pure Physics Isolation**: All physics calculations (`V = IR`, unit formatting, circuit topology validation) must remain framework-agnostic and independent of React or Express.
2. **Strict TypeScript**: Avoid `any`; share contracts and Zod validation schemas between frontend and backend via the `shared` workspace.
3. **Low-Bandwidth & Accessibility First**: Keep bundle sizes lean, support keyboard navigation, and provide reduced-animation options for Ethiopian secondary-school students on constrained hardware or networks.
4. **Atomic Commits**: Each commit implements a single, verifiable task with relevant tests and passes type-checking, linting, and tests.
