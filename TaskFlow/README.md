# TaskFlow – Project & Task Management System

A full-stack project and task management application built using React, TypeScript, FastAPI, and PostgreSQL.

TaskFlow helps users organize projects, manage tasks, assign responsibilities, and track work through a secure and role-based system.

## Features

- User registration and login
- JWT-based authentication
- Role-based access control (Admin and Member)
- Create, view, update, and delete projects
- Create, view, update, and delete tasks
- Assign tasks to users
- Project ownership and access control
- REST API integration
- Automated backend testing

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| ORM | SQLAlchemy |
| Validation | Pydantic |
| Authentication | JWT, Bcrypt |
| API Communication | Axios, REST API |
| Testing | Pytest, SQLite |
| Version Control | Git, GitHub |

## Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   ├── admin.py
│   │   │   ├── auth.py
│   │   │   ├── projects.py
│   │   │   └── tasks.py
│   │   ├── services/
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── models.py
│   │   └── schemas.py
│   ├── tests/
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.10+
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mansidhenge10/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the database connection and required environment variables.

Start the backend:

```bash
python -m uvicorn app.main:app --reload
```

Backend API: http://127.0.0.1:8000

API Documentation: http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: http://localhost:5173

## Testing

Run backend tests:

```bash
cd backend
python -m pytest -v
```

**Current test results:** 13 tests passed.

Build the frontend:

```bash
cd frontend
npm run build
```

**Build status:** Successful.

## Learning Outcomes

Through this project, I developed practical experience in:

- Full-stack application development
- RESTful API development
- Authentication and authorization
- Relational database design
- SQLAlchemy ORM
- Frontend and backend integration
- Automated testing and debugging
- Git and GitHub workflows

## Author

**Mansi Dhenge**

GitHub: https://github.com/mansidhenge10

LinkedIn: https://linkedin.com/in/mansi-dhenge-69743a260

---

*TaskFlow – Organize projects. Manage tasks. Get work done.*
