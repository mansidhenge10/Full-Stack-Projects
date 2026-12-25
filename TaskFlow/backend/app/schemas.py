
from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field


# Common configuration
class ORMBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# USER SCHEMAS

class UserCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(ORMBase):
    id: int
    full_name: str
    email: EmailStr
    role: str
    is_active: bool
    created_at: datetime


# TOKEN SCHEMAS

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


# PROJECT SCHEMAS

class ProjectCreate(BaseModel):
    name: str = Field(min_length=2, max_length=150)
    description: Optional[str] = None


class ProjectUpdate(BaseModel):
    name: Optional[str] = Field(
        default=None,
        min_length=2,
        max_length=150,
    )
    description: Optional[str] = None


class ProjectResponse(ORMBase):
    id: int
    name: str
    description: Optional[str]
    owner_id: int
    created_at: datetime


# TASK SCHEMAS

class TaskCreate(BaseModel):
    title: str = Field(min_length=2, max_length=200)
    description: Optional[str] = None
    status: str = "pending"
    priority: str = "medium"
    project_id: int
    assigned_to: Optional[int] = None


class TaskUpdate(BaseModel):
    title: Optional[str] = Field(
        default=None,
        min_length=2,
        max_length=200,
    )
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    assigned_to: Optional[int] = None


class TaskResponse(ORMBase):
    id: int
    title: str
    description: Optional[str]
    status: str
    priority: str
    project_id: int
    assigned_to: Optional[int]
    created_at: datetime

