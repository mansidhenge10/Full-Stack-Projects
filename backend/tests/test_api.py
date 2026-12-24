
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.database import Base, get_db


# Separate in-memory database for testing
TEST_DATABASE_URL = "sqlite://"

test_engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=test_engine,
)


@pytest.fixture
def client():
    Base.metadata.create_all(bind=test_engine)

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=test_engine)


def test_home_endpoint(client):
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["status"] == "Running"


def test_health_endpoint(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_login_without_credentials(client):
    response = client.post("/auth/login", data={})

    assert response.status_code == 422


def test_register_user(client):
    response = client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "newuser@example.com",
            "password": "TestPassword123",
        },
    )

    assert response.status_code == 201
    assert response.json()["email"] == "newuser@example.com"
    assert "hashed_password" not in response.json()


def test_login_with_valid_credentials(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "loginuser@example.com",
            "password": "TestPassword123",
        },
    )

    response = client.post(
        "/auth/login",
        data={
            "username": "loginuser@example.com",
            "password": "TestPassword123",
        },
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"


def test_login_with_wrong_password(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Test User",
            "email": "wrongpass@example.com",
            "password": "TestPassword123",
        },
    )

    response = client.post(
        "/auth/login",
        data={
            "username": "wrongpass@example.com",
            "password": "WrongPassword123",
        },
    )

    assert response.status_code == 401


def test_get_current_user_profile(client):
    client.post(
        "/auth/register",
        json={
            "full_name": "Profile User",
            "email": "profile@example.com",
            "password": "TestPassword123",
        },
    )

    login_response = client.post(
        "/auth/login",
        data={
            "username": "profile@example.com",
            "password": "TestPassword123",
        },
    )

    token = login_response.json()["access_token"]

    response = client.get(
        "/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 200
    assert response.json()["email"] == "profile@example.com"
    assert response.json()["full_name"] == "Profile User"

def create_authenticated_user(client, email="crud@example.com"):
    response = client.post(
        "/auth/register",
        json={
            "full_name": "CRUD Test User",
            "email": email,
            "password": "TestPassword123",
        },
    )
    assert response.status_code == 201

    login_response = client.post(
        "/auth/login",
        data={
            "username": email,
            "password": "TestPassword123",
        },
    )
    assert login_response.status_code == 200

    token = login_response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}


def test_project_crud(client):
    headers = create_authenticated_user(client)

    # Create project
    create_response = client.post(
        "/projects/",
        json={
            "name": "Test Project",
            "description": "Project created during testing",
        },
        headers=headers,
    )

    assert create_response.status_code == 201
    project_id = create_response.json()["id"]

    # List projects
    list_response = client.get(
        "/projects/",
        headers=headers,
    )

    assert list_response.status_code == 200
    assert len(list_response.json()) == 1

    # Update project
    update_response = client.put(
        f"/projects/{project_id}",
        json={"name": "Updated Test Project"},
        headers=headers,
    )

    assert update_response.status_code == 200
    assert update_response.json()["name"] == "Updated Test Project"

    # Delete project
    delete_response = client.delete(
        f"/projects/{project_id}",
        headers=headers,
    )

    assert delete_response.status_code == 200

    # Confirm project is deleted
    final_response = client.get(
        "/projects/",
        headers=headers,
    )

    assert final_response.json() == []


def test_project_access_denied_for_another_user(client):
    owner_headers = create_authenticated_user(
        client,
        "owner@example.com",
    )

    other_headers = create_authenticated_user(
        client,
        "other@example.com",
    )

    project_response = client.post(
        "/projects/",
        json={"name": "Private Project"},
        headers=owner_headers,
    )

    project_id = project_response.json()["id"]

    response = client.put(
        f"/projects/{project_id}",
        json={"name": "Unauthorized Update"},
        headers=other_headers,
    )

    assert response.status_code == 404


def test_task_crud(client):
    headers = create_authenticated_user(client)

    project_response = client.post(
        "/projects/",
        json={"name": "Task Test Project"},
        headers=headers,
    )

    assert project_response.status_code == 201
    project_id = project_response.json()["id"]

    # Create task
    create_response = client.post(
        "/tasks/",
        json={
            "title": "Test Task",
            "description": "Task created during testing",
            "status": "pending",
            "priority": "high",
            "project_id": project_id,
        },
        headers=headers,
    )

    assert create_response.status_code == 201
    task_id = create_response.json()["id"]

    # List tasks
    list_response = client.get(
        "/tasks/",
        headers=headers,
    )

    assert list_response.status_code == 200
    assert len(list_response.json()) == 1

    # Update task
    update_response = client.put(
        f"/tasks/{task_id}",
        json={
            "title": "Updated Test Task",
            "priority": "medium",
        },
        headers=headers,
    )

    assert update_response.status_code == 200
    assert update_response.json()["title"] == "Updated Test Task"
    assert update_response.json()["priority"] == "medium"

    # Delete task
    delete_response = client.delete(
        f"/tasks/{task_id}",
        headers=headers,
    )

    assert delete_response.status_code == 200

    # Confirm task is deleted
    final_response = client.get(
        "/tasks/",
        headers=headers,
    )

    assert final_response.json() == []


def test_task_creation_for_another_users_project(client):
    owner_headers = create_authenticated_user(
        client,
        "taskowner@example.com",
    )

    other_headers = create_authenticated_user(
        client,
        "taskother@example.com",
    )

    project_response = client.post(
        "/projects/",
        json={"name": "Owner Project"},
        headers=owner_headers,
    )

    project_id = project_response.json()["id"]

    response = client.post(
        "/tasks/",
        json={
            "title": "Unauthorized Task",
            "project_id": project_id,
        },
        headers=other_headers,
    )

    assert response.status_code == 404
