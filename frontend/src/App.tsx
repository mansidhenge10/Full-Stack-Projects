
import { useEffect, useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";

import {
  loginUser,
  registerUser,
  getCurrentUser,
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  logoutUser,
  getApiError,
} from "./services/api";

interface User {
  id: number;
  full_name: string;
  email: string;
  role: string;
}

interface Project {
  id: number;
  name: string;
  description: string | null;
  owner_id: number;
  created_at: string;
}

interface Task {
  id: number;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  project_id: number;
  assigned_to: number | null;
  created_at: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  const [activePage, setActivePage] = useState("Dashboard");
  const [authPage, setAuthPage] = useState<"login" | "register">("login");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load user session
  useEffect(() => {
    const initializeApp = async () => {
      const token = localStorage.getItem("taskflow_token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch {
        logoutUser();
      } finally {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Load projects and tasks after authentication
  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        setError("");

        const [projectData, taskData] = await Promise.all([
          getProjects(),
          getTasks(),
        ]);

        setProjects(projectData);
        setTasks(taskData);
      } catch (err) {
        setError(getApiError(err));
      }
    };

    loadData();
  }, [user]);

  // Login
  const handleLogin = async (email: string, password: string) => {
    try {
      await loginUser(email, password);

      const currentUser = await getCurrentUser();
      setUser(currentUser);
      setActivePage("Dashboard");
    } catch (err) {
      logoutUser();
      throw new Error(getApiError(err));
    }
  };

  // Register
  const handleRegister = async (
    fullName: string,
    email: string,
    password: string
  ) => {
    try {
      await registerUser(fullName, email, password);
      setAuthPage("login");
    } catch (err) {
      throw new Error(getApiError(err));
    }
  };

  // Logout
  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setProjects([]);
    setTasks([]);
    setAuthPage("login");
    setActivePage("Dashboard");
  };

  // Create project
  const handleCreateProject = async (
    name: string,
    description: string
  ) => {
    try {
      await createProject({ name, description });
      setProjects(await getProjects());
    } catch (err) {
      throw new Error(getApiError(err));
    }
  };

  // Update project
  const handleUpdateProject = async (
    id: number,
    name: string,
    description: string
  ) => {
    try {
      await updateProject(id, { name, description });
      setProjects(await getProjects());
    } catch (err) {
      throw new Error(getApiError(err));
    }
  };

  // Delete project
  const handleDeleteProject = async (id: number) => {
    try {
      await deleteProject(id);
      setProjects(await getProjects());
      setTasks(await getTasks());
    } catch (err) {
      throw new Error(getApiError(err));
    }
  };

  // Create task
  const handleCreateTask = async (data: {
    title: string;
    description: string;
    status: string;
    priority: string;
    project_id: number;
  }) => {
    try {
      await createTask(data);
      setTasks(await getTasks());
    } catch (err) {
      throw new Error(getApiError(err));
    }
  };

  // Update task
  const handleUpdateTask = async (
    id: number,
    data: {
      title: string;
      description: string;
      status: string;
      priority: string;
    }
  ) => {
    try {
      await updateTask(id, data);
      setTasks(await getTasks());
    } catch (err) {
      throw new Error(getApiError(err));
    }
  };

  // Delete task
  const handleDeleteTask = async (id: number) => {
    try {
      await deleteTask(id);
      setTasks(await getTasks());
    } catch (err) {
      throw new Error(getApiError(err));
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-600">
        Loading TaskFlow...
      </div>
    );
  }

  // Authentication screens
  if (!user) {
    return authPage === "login" ? (
      <Login
        onLogin={handleLogin}
        onNavigateRegister={() => setAuthPage("register")}
      />
    ) : (
      <Register
        onRegister={handleRegister}
        onNavigateLogin={() => setAuthPage("login")}
      />
    );
  }

  // Main application
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={handleLogout}
      />

      <main className="min-w-0 flex-1">
        <Header
          userName={user.full_name}
          userEmail={user.email}
        />

        <div className="p-6 lg:p-8">
          {error && (
            <div className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {activePage === "Dashboard" && (
            <Dashboard
              projects={projects}
              tasks={tasks}
              onNavigate={setActivePage}
            />
          )}

          {activePage === "Projects" && (
            <Projects
              projects={projects}
              onCreate={handleCreateProject}
              onUpdate={handleUpdateProject}
              onDelete={handleDeleteProject}
            />
          )}

          {activePage === "Tasks" && (
            <Tasks
              tasks={tasks}
              projects={projects}
              onCreate={handleCreateTask}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
