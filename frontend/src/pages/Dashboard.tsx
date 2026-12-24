
import {
    FolderKanban,
    ListTodo,
    CheckCircle2,
    Clock,
    Plus,
    ArrowRight,
} from "lucide-react";

import StatCard from "../components/StatCard";

interface Project {
    id: number;
    name: string;
    description: string | null;
    created_at: string;
}

interface Task {
    id: number;
    title: string;
    status: string;
    priority: string;
    project_id: number;
}

interface DashboardProps {
    projects: Project[];
    tasks: Task[];
    onNavigate: (page: string) => void;
}

function Dashboard({
    projects,
    tasks,
    onNavigate,
}: DashboardProps) {
    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const stats = [
        {
            title: "Total Projects",
            value: projects.length,
            icon: FolderKanban,
            color: "bg-indigo-100 text-indigo-600",
            description: "Your workspace projects",
        },
        {
            title: "Total Tasks",
            value: tasks.length,
            icon: ListTodo,
            color: "bg-blue-100 text-blue-600",
            description: "Tasks across your projects",
        },
        {
            title: "Completed Tasks",
            value: completedTasks,
            icon: CheckCircle2,
            color: "bg-emerald-100 text-emerald-600",
            description: "Successfully completed",
        },
        {
            title: "Pending Tasks",
            value: pendingTasks,
            icon: Clock,
            color: "bg-amber-100 text-amber-600",
            description: "Waiting to be completed",
        },
    ];

    return (
        <div className="space-y-8">
            {/* Page Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Dashboard Overview
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Track your projects and manage your daily work.
                    </p>
                </div>

                <button
                    onClick={() => onNavigate("Projects")}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    New Project
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                    <StatCard key={stat.title} {...stat} />
                ))}
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                {/* Recent Projects */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">
                            Recent Projects
                        </h2>

                        <button
                            onClick={() => onNavigate("Projects")}
                            className="flex items-center gap-1 text-sm font-medium text-indigo-600"
                        >
                            View all <ArrowRight size={16} />
                        </button>
                    </div>

                    {projects.length === 0 ? (
                        <p className="py-8 text-center text-sm text-slate-500">
                            No projects found. Create your first project.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {projects.slice(0, 4).map((project) => (
                                <div
                                    key={project.id}
                                    className="flex items-center gap-4 rounded-xl bg-slate-50 p-4"
                                >
                                    <div className="rounded-lg bg-indigo-100 p-3 text-indigo-600">
                                        <FolderKanban size={21} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate font-semibold text-slate-800">
                                            {project.name}
                                        </h3>
                                        <p className="truncate text-sm text-slate-500">
                                            {project.description || "No description"}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                {/* Recent Tasks */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">
                            Recent Tasks
                        </h2>

                        <button
                            onClick={() => onNavigate("Tasks")}
                            className="flex items-center gap-1 text-sm font-medium text-indigo-600"
                        >
                            View all <ArrowRight size={16} />
                        </button>
                    </div>

                    {tasks.length === 0 ? (
                        <p className="py-8 text-center text-sm text-slate-500">
                            No tasks found.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {tasks.slice(0, 4).map((task) => (
                                <div
                                    key={task.id}
                                    className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
                                >
                                    <div className="min-w-0">
                                        <h3 className="truncate font-semibold text-slate-800">
                                            {task.title}
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            Priority: {task.priority}
                                        </p>
                                    </div>

                                    <span className="shrink-0 rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                                        {task.status.replace("_", " ")}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
}

export default Dashboard;
