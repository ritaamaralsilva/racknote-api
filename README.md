# Racknote

Racknote is a full-stack application for managing Eurorack modular synthesizer cases, rows, modules, and placements.

## Repository structure

- `backend/` — Java 21, Spring Boot, Spring Data JPA, PostgreSQL, and Flyway.
- `frontend/` — Angular and TypeScript.
- `docker-compose.yml` — local PostgreSQL database.

The backend and frontend remain independently runnable applications. The frontend development server proxies API requests to the backend.

## Requirements

- Java 21
- Node.js and npm
- Docker Desktop with Docker Compose

## First-time setup

From the repository root:

```bash
cp .env.example .env
```

Edit `.env` and replace `POSTGRES_PASSWORD` with your own password before starting the database. Keep `.env` private and do not commit it.

```bash
docker compose up -d
```

Start the backend from the repository root in one terminal:

```bash
./backend/scripts/dev.sh
```

Start the frontend in another terminal:

```bash
cd frontend
npm start
```

Open <http://localhost:4200>. The Angular dev server proxies `/api` requests to `http://localhost:8080`.

The seeded main-case endpoint is available at <http://localhost:8080/api/cases/main>, and the health endpoint is <http://localhost:8080/racknote/alive>.

## Account pages

The sign-in, sign-up, password recovery, password reset and email verification pages are frontend previews only. They validate form input but do not send or store credentials, create accounts, send emails or authenticate users. Cases and API endpoints are not protected by these pages.

## Module catalog

Open <http://localhost:4200/modules/new> or choose **Add new module** to request a module by manufacturer and model. The request is stored as pending; it does not create a catalog entry.

The backend startup script enables the `local-review` profile for local development only. This profile binds the backend to `127.0.0.1`; do not expose it through a network proxy. `POST /api/module-review-requests` is disabled without the profile, and `GET /api/modules` lists approved catalog entries. Authentication, the review backoffice, and approval are not yet implemented. Existing case and placement endpoints are not private; keep the API local.

## PostgreSQL and pgAdmin

The Compose service exposes PostgreSQL on the host port set by `POSTGRES_PORT` in `.env` (5433 by default). For pgAdmin, use:

- Host: `localhost`
- Port: `5433`
- Database: `racknote`
- Username: `racknote`
- Password: the local value in `.env`

For an existing PostgreSQL volume, changing `.env` alone does not change the database password. Update the PostgreSQL user's password separately and then update `.env` to match.

To stop the database without deleting its data:

```bash
docker compose down
```

## Validation

Backend tests:

```bash
cd backend
./mvnw test
```

Frontend tests and production build:

```bash
cd frontend
npm test -- --watch=false
npm run build
```

### Browser end-to-end tests

The Playwright tests exercise the Angular UI, Spring Boot API, Flyway migrations, and PostgreSQL together. They cover rendering the case, submitting a review request and checking its persistence and duplicate handling, and navigating the account previews and 404 page.

Requirements: Java 21, Node.js, Docker Desktop with the Docker CLI and Compose available, and free local ports 14200 and 18080. Install the frontend dependencies and Chromium once:

```bash
cd frontend
npm ci
npx playwright install chromium
```

Run the tests from `frontend/`:

```bash
npm run test:e2e
```

Each run starts its own temporary PostgreSQL container with an ephemeral password and no persistent database volume, then starts the backend and frontend on the test ports. It does not use the development `.env` or database. The test services and container are stopped when the run finishes; do not expose the test backend to the network. Test traces on failure are stored under `frontend/test-results/`, which is ignored by Git.

The account pages are still previews: the browser tests do not test real authentication or email delivery.
