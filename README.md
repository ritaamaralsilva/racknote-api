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
docker compose up -d
```

Start the backend in one terminal:

```bash
cd backend
./scripts/env.sh ./mvnw spring-boot:run
```

Start the frontend in another terminal:

```bash
cd frontend
npm start
```

Open <http://localhost:4200>. The Angular dev server proxies `/api` requests to `http://localhost:8080`.

The seeded main-case endpoint is available at <http://localhost:8080/api/cases/main>, and the health endpoint is <http://localhost:8080/racknote/alive>.

## PostgreSQL and pgAdmin

The Compose service exposes PostgreSQL on the host port set by `POSTGRES_PORT` in `.env` (5433 by default). For pgAdmin, use:

- Host: `localhost`
- Port: `5433`
- Database: `racknote`
- Username: `racknote`
- Password: the local value in `.env`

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
