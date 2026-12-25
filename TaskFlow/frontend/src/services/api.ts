
import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach JWT token to authenticated requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("taskflow_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Extract useful error messages
export function getApiError(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const detail = error.response?.data?.detail;

        if (typeof detail === "string") {
            return detail;
        }

        if (Array.isArray(detail)) {
            return detail.map((item) => item.msg).join(", ");
        }

        return error.message || "Something went wrong.";
    }

    return "An unexpected error occurred.";
}

// LOGIN
export async function loginUser(email: string, password: string) {
    const formData = new URLSearchParams();

    formData.append("username", email);
    formData.append("password", password);

    const response = await api.post("/auth/login", formData, {
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
    });

    localStorage.setItem("taskflow_token", response.data.access_token);

    return response.data;
}

// REGISTER
export async function registerUser(
    fullName: string,
    email: string,
    password: string
) {
    const response = await api.post("/auth/register", {
        full_name: fullName,
        email,
        password,
    });

    return response.data;
}

// GET CURRENT USER
export async function getCurrentUser() {
    const response = await api.get("/auth/me");
    return response.data;
}

// PROJECT APIs
export async function getProjects() {
    const response = await api.get("/projects/");
    return response.data;
}

export async function createProject(data: {
    name: string;
    description: string;
}) {
    const response = await api.post("/projects/", data);
    return response.data;
}

export async function updateProject(
    id: number,
    data: { name: string; description: string }
) {
    const response = await api.put(`/projects/${id}`, data);
    return response.data;
}

export async function deleteProject(id: number) {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
}

// TASK APIs
export async function getTasks() {
    const response = await api.get("/tasks/");
    return response.data;
}

export async function createTask(data: {
    title: string;
    description: string;
    status: string;
    priority: string;
    project_id: number;
}) {
    const response = await api.post("/tasks/", data);
    return response.data;
}

export async function updateTask(
    id: number,
    data: {
        title: string;
        description: string;
        status: string;
        priority: string;
    }
) {
    const response = await api.put(`/tasks/${id}`, data);
    return response.data;
}

export async function deleteTask(id: number) {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
}

// LOGOUT
export function logoutUser() {
    localStorage.removeItem("taskflow_token");
}

export default api;
