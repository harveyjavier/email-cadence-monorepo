# Email Cadence Monorepo

This is a TypeScript monorepo implementing an email cadence system using Next.js (web), NestJS (api), and Temporal.io (worker).

## Installation

1. Clone the repo.
2. Run `npm install` in the root to install all dependencies across workspaces.

## Temporal.io Configuration

Assume Temporal.io is running locally. Start it with:
- `temporal server start-dev` (install Temporal CLI if needed: https://docs.temporal.io/cli)

Placeholders:
- Temporal server address: `localhost:7233`
- Namespace: `default`
- Task queue: `email-queue`

Update in `apps/api/src/app.service.ts` and `apps/worker/src/main.ts` if different.

## How to Run

- All apps: `npm run dev`
- Web only: `npm run dev:web` (runs on http://localhost:3000)
- API only: `npm run dev:api` (runs on http://localhost:3001)
- Worker only: `npm run dev:worker`

## Example API Calls

- Create cadence: POST /cadences { "id": "cad_123", "name": "Welcome Flow", "steps": [...] }
- Get cadence: GET /cadences/cad_123
- Update cadence: PUT /cadences/cad_123 { updated JSON }
- Enroll contact: POST /enrollments { "cadenceId": "cad_123", "contactEmail": "test@example.com" } → returns { "enrollmentId": "uuid" }
- Get enrollment state: GET /enrollments/uuid → { "currentStepIndex": 0, "status": "RUNNING", "stepsVersion": 1 }
- Update running cadence: POST /enrollments/uuid/update-cadence { "steps": [new steps array] }

Use the web UI at http://localhost:3000 for interactive testing.
