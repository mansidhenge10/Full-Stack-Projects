# TaskFlow – Distributed Microservices System

A containerized task management backend built using **Python, FastAPI, Go, PostgreSQL, and Docker**. The system follows a microservices architecture with separate authentication, task management, and notification services.

## Architecture

```mermaid
flowchart TD
    A[Client / API Request] --> B[Auth Service<br/>FastAPI :8001]
    B --> C[(PostgreSQL<br/>Auth Database)]
    A --> D[Tasks Service<br/>FastAPI :8002]
    D --> E[(PostgreSQL<br/>Tasks Database)]
    D --> F[Notification Service<br/>Go :8003]
    F --> G[In-Memory Notification Storage]
```

## Microservices

### 1. Authentication Service
- User registration and login.
- Password hashing using Argon2.
- JWT-based authentication.
- User account management.
- PostgreSQL integration.

**Port:** `8001`

### 2. Tasks Service
- Create tasks.
- Retrieve tasks.
- Update tasks.
- Delete tasks.
- User-specific task ownership.
- JWT token verification.
- Automatic notification requests after task creation.

**Port:** `8002`

### 3. Notification Service
- Developed using Go.
- Create notifications using REST API.
- Retrieve stored notifications.
- Unique notification IDs.
- Thread-safe in-memory storage.
- HTTP health endpoint.
- Request logging.

**Port:** `8003`

## Technology Stack

| Category | Technologies |
|---|---|
| Backend | Python, FastAPI |
| Microservice | Go |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Authentication | JWT, Argon2 |
| API | REST |
| Containerization | Docker, Docker Compose |
| Testing | Pytest, Go Testing |

## Project Structure

```text
TaskFlow-Distributed/
│
├── auth-service/
│   ├── app/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   └── config.py
│   ├── tests/
│   ├── Dockerfile
│   └── requirements.txt
│
├── tasks-service/
│   ├── app/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   └── config.py
│   ├── tests/
│   ├── Dockerfile
│   └── requirements.txt
│
├── notification-service/
│   ├── main.go
│   ├── main_test.go
│   ├── go.mod
│   └── Dockerfile
│
├── database/
│   └── init.sql
│
├── docker-compose.yml
└── README.md
```

## Running the Project

### Prerequisites
- Docker Desktop
- Git

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd TaskFlow-Distributed
```

### 2. Configure environment variables

Create a root `.env` file containing:

```env
POSTGRES_PASSWORD=your_secure_database_password
```

Create `.env` files for both Python services with their respective database URLs, JWT secret, and configuration settings.

Use the same strong JWT secret for both services. Never commit environment files or expose credentials.

### 3. Start all services

```bash
docker compose up -d --build
```

### 4. Check running containers

```bash
docker compose ps
```

## API Documentation

FastAPI provides interactive Swagger documentation.

| Service | Documentation |
|---|---|
| Auth Service | http://localhost:8001/docs |
| Tasks Service | http://localhost:8002/docs |

### Health Endpoints

```text
GET http://localhost:8001/health
GET http://localhost:8002/health
GET http://localhost:8003/health
```

### Notification API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/notifications` | Create notification |
| GET | `/notifications` | Retrieve notifications |

Example request:

```json
{
  "user_id": 1,
  "message": "Your task has been created successfully",
  "type": "task_created"
}
```

## Testing

### Authentication Service

```powershell
$env:PYTHONPATH = "$PWD\auth-service"
.\auth-service\.venv\Scripts\python.exe -m pytest tests\test_auth.py -v
```

### Tasks Service

```powershell
$env:PYTHONPATH = "$PWD\tasks-service"
.\auth-service\.venv\Scripts\python.exe -m pytest tests\test_tasks.py -v
```

### Go Notification Service

```bash
cd notification-service
go test -v ./...
```

### Test Results

| Service | Tests Passed |
|---|---:|
| Authentication | 5 |
| Tasks | 6 |
| Notifications | 3 |
| **Total** | **14** |

## Current Limitations

- Notification data is stored in memory and is lost when the Go service restarts.
- The notification service currently does not have persistent database storage.
- End-to-end authenticated task creation is still pending final verification.

## Future Improvements

- Persistent notification storage using PostgreSQL.
- Automated integration testing.
- Improved service-to-service authentication.
- Centralized logging and monitoring.
- Cloud deployment.

## Author

**Mansi Dhenge**

GitHub: https://github.com/mansidhenge10

LinkedIn: https://linkedin.com/in/mansi-dhenge-69743a260