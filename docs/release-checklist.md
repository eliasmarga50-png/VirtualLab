# VirtualLab Release Acceptance Criteria

- [x] **Physics Accuracy**: Pure TypeScript Ohm's Law solver ($V = IR$, $I = V/R$, $R = V/I$) validated against independent reference datasets and edge cases ($0\text{ V}$, $0\,\Omega$, open circuit, negative inputs).
- [x] **Interactive Circuit**: React Konva bench with Battery, Resistor, Switch, Ammeter, Voltmeter, wires, topology validation, analog needles, polarity badges, and current-flow animation.
- [x] **Guided Learning & Assessment**: 5-step guided procedure, prediction activities, 8-question assessment (conceptual, numerical, graph, prediction), automatic scoring, and local/cloud progress persistence.
- [x] **Data & Graphing**: Measurement table with inline editing/deletion, Recharts $V$–$I$ plot with linear regression slope & $R^2$, and CSV/JSON export.
- [x] **Ethiopian Student Accessibility**: English, Amharic (`am`), and Afaan Oromo (`om`) localization, reduced-animation mode, mobile-first 44px touch targets, ARIA live regions, and vendor chunk splitting.
- [x] **Security & Quality**: Scrypt password hashing, JWT Bearer auth, Zod validation on shared contracts & REST APIs, ESLint, Prettier, strict TypeScript, and automated Vitest suites across `shared`, `backend`, and `frontend`.
