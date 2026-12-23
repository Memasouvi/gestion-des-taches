# Gestion des taches

Task management application: Angular frontend, Spring Boot backend (Java 17), MySQL database.

## Build & Run (Docker)

Copy `.env.example` to `.env` and set your passwords before starting:

```bash
cp .env.example .env
docker compose up -d --build
```

Backend standalone image:

```bash
docker build -t task-backend ./backend
docker run -p 8081:8081 task-backend
```

## Ports

- Frontend: `4200`
- Backend: `8081`
- MySQL: `3307`
