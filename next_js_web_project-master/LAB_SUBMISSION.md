# Docker Lab Submission

## Docker Hub Repository

https://hub.docker.com/r/ahmedwageh111/next-js-web-project

## Setup Instructions

1. Install Docker Desktop.
2. Install Docker Compose.
3. Install Git.
4. Login to Docker Hub:

```powershell
docker login
```

5. Open the project directory:

```powershell
cd C:\Users\LENOVO\Downloads\next_js_web_project-master\next_js_web_project-master
```

## Build Commands

Build the frontend image:

```powershell
docker build -t ahmedwageh111/next-js-web-project:latest .
```

Check the final image size:

```powershell
docker images ahmedwageh111/next-js-web-project:latest
```

## Run Commands

Start the application and database using Docker Compose:

```powershell
docker compose up -d
```

Open the frontend:

```text
http://localhost:3002
```

Check running containers:

```powershell
docker compose ps
```

## Networks

List Docker networks:

```powershell
docker network ls
```

Inspect the custom network:

```powershell
docker network inspect next_js_web_project-master_web-project-network
```

## Volumes

List Docker volumes:

```powershell
docker volume ls
```

Inspect the named database volume:

```powershell
docker volume inspect next_js_web_project-master_mongo-data
```

## Push Commands

Push the image to Docker Hub:

```powershell
docker push ahmedwageh111/next-js-web-project:latest
```

## Screenshots To Include

- `docker images ahmedwageh111/next-js-web-project:latest`
- `docker compose ps`
- `docker push ahmedwageh111/next-js-web-project:latest`
- `docker network ls`
- `docker network inspect next_js_web_project-master_web-project-network`
- `docker volume ls`
- `docker volume inspect next_js_web_project-master_mongo-data`
