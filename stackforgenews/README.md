# STACKFORGE News Portal

A full-stack modern news portal modeled after CNA International, built with **Spring Boot 4.2.0 (Java 24)**, **React 19 + Vite**, **PostgreSQL 16**, **Flyway**, **JWT Authentication**, **AWS S3**, and **Docker Compose**.

---

## Project Structure

```text
stackforgenewsproject/
├── docker-compose.yml          # Orchestrates Postgres, Backend, Frontend, and Adminer
├── .env                        # Local environment variables (DB, JWT, AWS S3)
├── stackforgenews/             # Spring Boot 4.2.0 (Java 24, Gradle) backend
└── stackforge-news-front/      # React 19 + Vite 8 frontend
```

---

## Prerequisites (What You Need on Any Computer)

### Option A: Run Everything with Docker (Recommended)
You only need:
- [Git](https://git-scm.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (includes Docker Compose)

### Option B: Run Locally (IntelliJ + VS Code)
- **Java 24 JDK** (e.g., Eclipse Temurin or Oracle JDK 24)
- **Node.js 22+** and `npm`
- **Docker Desktop** (for running PostgreSQL + Adminer) or a local **PostgreSQL 16** installation
- **IntelliJ IDEA** (backend) & **VS Code** (frontend / full project)

---

## 1. Environment Setup

Create or update the `.env` file in the project root (`stackforgenewsproject/.env`):

```env
# PostgreSQL
POSTGRES_DB=stackforge_news_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
DB_PORT=5432

# Backend
SERVER_PORT=8080
CORS_ALLOWED_ORIGINS=http://localhost:5173
JWT_SECRET=change-me-in-production-min-256-bit-secret-key-placeholder
JWT_EXPIRATION_MS=86400000

# AWS S3 (required for /api/v1/media/** uploads)
AWS_REGION=ap-southeast-1
AWS_S3_BUCKET=stackforgenews-media
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
```

> **Security Note:** `.env` is ignored by Git. Never commit real AWS keys or production JWT secrets.

---

## 2. How to Run with Docker (Any Computer)

From the project root (`stackforgenewsproject/`):

```bash
# Build and start all containers (PostgreSQL, Backend, Frontend, Adminer)
docker compose up -d --build

# Check container status
docker compose ps

# View backend logs
docker logs stackforge-backend -f

# Stop all containers
docker compose down

# Stop containers AND wipe database volume (fresh reset)
docker compose down -v
```

Flyway automatically runs all migrations in `stackforgenews/src/main/resources/db/migration/` (`V1__init_schema.sql`, `V2__seed_sample_data.sql`) when the backend starts.

---

## 3. How to Run Locally (IntelliJ + VS Code)

If you prefer editing and debugging the backend in **IntelliJ** and frontend in **VS Code**:

1. **Start PostgreSQL & Adminer in Docker:**
   ```bash
   docker compose up -d postgres adminer
   ```
2. **Run the Backend in IntelliJ:**
   - Open `stackforgenewsproject/stackforgenews` in IntelliJ IDEA.
   - Set **Project SDK** to **Java 24** (**File → Project Structure → SDK**).
   - Click **Reload All Gradle Projects**.
   - Run `StackforgeNewsApplication` (or run `./gradlew bootRun` from terminal).
   - *Tip:* If you customize values in `.env` (such as AWS keys), pass them in IntelliJ **Run Configuration → Environment variables** (or use the IntelliJ **EnvFile** plugin).
3. **Run the Frontend in VS Code:**
   ```bash
   cd stackforge-news-front
   npm install
   npm run dev
   ```

---

## 4. Service URLs & Database Access

Once running, open:

| Service | URL | Notes |
| --- | --- | --- |
| **Frontend (React)** | http://localhost:5173 | Web application |
| **Backend API** | http://localhost:8080 | REST API base URL |
| **Swagger UI** | http://localhost:8080/swagger-ui.html | Interactive API documentation |
| **Database UI (Adminer)** | http://localhost:8081 | Web-based PostgreSQL viewer |

### Viewing the Database (Adminer — phpMyAdmin-style UI)
Open **http://localhost:8081** and log in with:
- **System:** `PostgreSQL`
- **Server:** `postgres` *(use `localhost` if connecting from IntelliJ, DBeaver, or pgAdmin)*
- **Username:** `postgres`
- **Password:** `postgres`
- **Database:** `stackforge_news_db`

### Viewing via Terminal (`psql`)
```bash
docker exec -it stackforge-postgres psql -U postgres -d stackforge_news_db
```
Inside `psql`: `\dt` lists all tables, `\d <table_name>` shows columns, and `\q` exits.

---

## 5. API & Role Overview

- **Public (`permitAll`):**
  - `POST /api/v1/auth/register`, `POST /api/v1/auth/login`
  - `GET /api/v1/articles/**`, `/api/v1/categories/**`, `/api/v1/editions/**`, `/api/v1/tags/**`, `/api/v1/videos/**`, `/api/v1/podcasts/**`, `/api/v1/ads/**`
  - `POST /api/v1/ads/{id}/click`
- **Authenticated (`USER`, `EDITOR`, `ADMIN`):**
  - `/api/v1/bookmarks/**`, `/api/v1/newsletters/**`, `/api/v1/users/**`
- **Admin / Editor Only (`ROLE_ADMIN`, `ROLE_EDITOR`):**
  - `/api/v1/admin/**` (manage articles, categories, editions, tags, videos, podcasts, ads)
  - `/api/v1/media/upload` & `DELETE /api/v1/media` (AWS S3 media management)


