# STACKFORGE News Portal

A full-stack news portal built with **Spring Boot 4.2.0 (Java 24)**, **React 19 + Vite**, **PostgreSQL 16**, **Flyway**, **JWT authentication**, and **Docker Compose**. Media uploads use **AWS S3**.

## Project Structure

```text
stackforgenewsproject/
├── docker-compose.yml          # Runs Postgres, Backend, Frontend and Adminer
├── stackforgenews/             # Spring Boot backend (Gradle)
└── stackforge-news-front/      # React + Vite frontend (served by nginx)
```

## Requirements

- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes Docker Compose)
  - On Windows, Docker Desktop needs WSL 2. If it complains, run `wsl --install` in an administrator PowerShell and restart.

## Quick Start

```bash
git clone https://github.com/prosva356-wq/stackforgenewsproject.git
cd stackforgenewsproject
docker compose up -d --build
```

The first build takes several minutes while Gradle and npm download dependencies. Later starts take seconds.

Check that everything is running:

```bash
docker compose ps
```

You should see four containers **Up**: `stackforge-postgres` (healthy), `stackforge-backend`, `stackforge-frontend`, `stackforge-adminer`.

## Service URLs

| Service | URL | Notes |
| --- | --- | --- |
| Frontend | http://localhost:5173 | Open with `localhost`, not `127.0.0.1` (CORS) |
| Backend API | http://localhost:8080 | REST API, base path `/api/v1` |
| Swagger UI | http://localhost:8080/swagger-ui.html | Interactive API docs |
| Adminer | http://localhost:8081 | Database web UI |

### Database login (Adminer)

| Field | Value |
| --- | --- |
| System | PostgreSQL |
| Server | `postgres` |
| Username | `postgres` |
| Password | `postgres` |
| Database | `stackforge_news_db` |

Flyway runs the migrations in `stackforgenews/src/main/resources/db/migration/` automatically on backend startup, which creates the schema and loads sample data.

## Everyday Commands

```bash
docker compose up -d              # start (no rebuild)
docker compose up -d --build      # rebuild after code changes
docker compose stop               # stop, keep data
docker compose down               # remove containers, keep database data
docker compose down -v            # remove containers AND wipe the database
docker compose logs -f backend    # follow backend logs
```

After a PC restart, open Docker Desktop and wait for **Engine running** before running any `docker compose` command.

## Configuration

Settings are in the `backend` service of `docker-compose.yml`:

| Variable | Purpose |
| --- | --- |
| `SPRING_DATASOURCE_URL` / `_USERNAME` / `_PASSWORD` | Database connection |
| `CORS_ALLOWED_ORIGINS` | Frontend origin allowed to call the API |
| `JWT_SECRET` / `JWT_EXPIRATION_MS` | Token signing key and lifetime |
| `AWS_REGION` / `AWS_S3_BUCKET` | S3 bucket for media |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | S3 credentials (empty by default) |

The frontend reads its API address from `stackforge-news-front/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8080/api/v1
```

Vite bakes this value in at build time, so after changing it run `docker compose up -d --build frontend`.

> **Security:** the values in `docker-compose.yml` are for local development only. Before deploying, change `JWT_SECRET` and the database password, and never commit real AWS keys. Disable Swagger in production (`springdoc.swagger-ui.enabled=false`).

## API Overview

- **Public:** `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, and `GET` on articles, categories, editions, tags, videos, podcasts and ads.
- **Authenticated (USER, EDITOR, ADMIN):** bookmarks, newsletters, users.
- **Admin / Editor only:** `/api/v1/admin/**` and media upload/delete (`/api/v1/media`).

Full details are in Swagger UI.

## Running Without Docker (optional)

1. Start only the database: `docker compose up -d postgres adminer`
2. Backend (Java 24 required): `cd stackforgenews && ./gradlew bootRun` (on Windows: `gradlew.bat bootRun`). Set the same environment variables as in `docker-compose.yml`, with the database host as `localhost`.
3. Frontend (Node.js 22+): `cd stackforge-news-front && npm install && npm run dev`

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `failed to connect to the docker API ... dockerDesktopLinuxEngine` | Docker Desktop isn't running. Open it and wait for **Engine running**. |
| `container name "/stackforge-postgres" is already in use` | Remove old containers: `docker rm -f stackforge-postgres stackforge-backend stackforge-adminer` |
| `unexpected EOF` while pulling images | Network dropped. Run the same command again; it resumes. |
| Frontend loads but shows no data | Open the site as `http://localhost:5173`, then check `docker logs stackforge-backend` and the browser console (F12). |
| Media upload fails | Add real AWS credentials to the backend environment. |
