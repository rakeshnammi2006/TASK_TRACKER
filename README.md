# Task Tracker — beginner full-stack project

A small CRUD project to practise connecting a frontend to a Java backend, using Git/GitHub, and deploying an application.

## Tech used
- Frontend: HTML, CSS, JavaScript (Fetch API)
- Backend: Java 17, Spring Boot, Spring Web, Spring Data JPA
- Database: H2 in-memory database
- Deployment: Docker (example: Render)

## Run locally

### Requirements
Install JDK 17+ and Maven 3.9+. Check:
```bash
java -version
mvn -version
```

### Start
Open a terminal in this folder and run:
```bash
mvn spring-boot:run
```
Open http://localhost:8080

The frontend is served by Spring Boot, so you do not need a separate frontend server.

## API endpoints

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Add a task |
| PUT | `/api/tasks/{id}` | Update title/completed |
| DELETE | `/api/tasks/{id}` | Delete a task |

Example POST body:
```json
{
  "title": "Learn Git",
  "completed": false
}
```

## Git and GitHub practice

1. Create an empty repository on GitHub named `task-tracker-learning`.
2. In this project folder, run:
```bash
git init
git status
git add .
git commit -m "Initial task tracker project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/task-tracker-learning.git
git push -u origin main
```
Replace `YOUR-USERNAME` with your GitHub username.

Practise making small changes:
```bash
git status
git add .
git commit -m "Improve task form"
git push
git log --oneline
```

Useful commands:
- `git diff` — see uncommitted changes
- `git pull` — get remote changes
- `git clone REPOSITORY_URL` — copy a GitHub repository
- `git switch -c feature/task-filter` — create and switch to a branch
- `git switch main` — return to main
- `git merge feature/task-filter` — merge a branch into main

## Deploy with Render (Docker)

1. Push this project to GitHub.
2. Sign in to Render and choose **New → Web Service**.
3. Connect your GitHub repository.
4. Select the repository root as the Docker build context.
5. Deploy. Render detects the included `Dockerfile`.
6. Open the generated URL and test add, complete, and delete.

Important: this starter uses an **in-memory H2 database**. Tasks reset when the app restarts or redeploys. This is intentional for a first learning project. Later, practise connecting PostgreSQL and using persistent storage.

## Suggested learning order

1. Run the project and understand the folders.
2. Inspect `index.html`, `style.css`, and `script.js`.
3. Learn what `fetch()` sends to the backend.
4. Read `TaskController` and map each endpoint to an HTTP method.
5. Understand Entity → Repository → Controller.
6. Make a Git commit after each small feature.
7. Push to GitHub and deploy with Render.
8. Later add validation, exception handling, PostgreSQL, login, and tests.

## Troubleshooting
- If port 8080 is busy, stop the other app using it.
- If Maven cannot download dependencies, check your internet connection and try again.
- If `mvn` is not recognised, install Maven or use an IDE with Maven support.
