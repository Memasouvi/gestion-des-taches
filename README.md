# Gestion de Tâches — Task Management Application

Full-stack Task Management web application built with **Spring Boot (Java 17+)** for the backend and **Angular (TypeScript)** for the frontend.

## Project Structure

```text
gestion-des-taches/
├── backend/       # Spring Boot REST API (Maven, Java 17+, H2 / JPA)
├── frontend/      # Angular 19 Standalone SPA
└── README.md
```

## Prerequisites

- **Java 17+**
- **Apache Maven 3.8+**
- **Node.js 18+** and **npm**

---

## 1. Running the Backend (Spring Boot)

The backend uses an in-memory **H2** database by default so it runs immediately without any external database setup.

```bash
cd backend
mvn spring-boot:run
```

- API base URL: `http://localhost:8080/api/tasks`
- H2 Console (optional): `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:taskdb`, User: `sa`, Password: empty)
- To switch to **PostgreSQL** or **MySQL**, uncomment the corresponding configuration in `backend/src/main/resources/application.properties` and add the driver dependency in `backend/pom.xml`.

### REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/tasks` | List tasks (optional query params: `status`, `priority`, `search`) |
| `GET` | `/api/tasks/{id}` | Get a task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/{id}` | Update an existing task |
| `PATCH` | `/api/tasks/{id}/status` | Update task status (`{ "status": "DONE" }`) |
| `DELETE` | `/api/tasks/{id}` | Delete a task |

---

## 2. Running the Frontend (Angular)

In a new terminal:

```bash
cd frontend
npm install
npx ng serve
```

- Open your browser at `http://localhost:4200`.
- CORS is pre-configured on the backend for `http://localhost:4200`.

---

## 3. CI/CD Architecture

This repository uses **GitHub Actions** (`.github/workflows/ci.yml`) to automatically validate every `push` and `pull_request` targeting the `main` branch:

- **`backend-ci` (Spring Boot)**:
  - Runs on `ubuntu-latest` with **JDK 17 (Temurin)** and Maven dependency caching.
  - Executes `mvn clean verify` inside `backend/` to compile the application and run tests/verification checks.
- **`frontend-ci` (Angular)**:
  - Runs on `ubuntu-latest` with **Node.js 20** and npm caching (`frontend/package-lock.json`).
  - Executes `npm ci` and `npm run build` inside `frontend/` to verify dependency resolution and production bundling.
