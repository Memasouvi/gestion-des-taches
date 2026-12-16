# Gestion des taches

Application de gestion des taches : Angular (frontend), Spring Boot (backend), MySQL (base de donnees).
Le projet entier se lance avec Docker, sans installer Java, Node ou MySQL.

## Demarrage

Prerequis : Docker Desktop installe et demarre.

Depuis le dossier du projet, execute :

    docker compose up -d --build

Puis ouvre : http://localhost:4200

## Ports

- Frontend (Angular + Nginx) : 4200
- Backend (Spring Boot) : 8081
- MySQL : 3307

## Commandes utiles

    docker compose ps
    docker compose logs -f backend
    docker compose down

Attention : ne pas utiliser docker compose down -v, cela supprime la base de donnees.
