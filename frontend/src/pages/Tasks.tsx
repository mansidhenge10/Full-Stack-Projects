
import { useState } from "react";
import {
    ListTodo,
    Plus,
    Pencil,
    Trash2,
    X,
    Save,
} from "lucide-react";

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

interface Project {
    id: number;
    name: string;
}

interface TasksProps {
    tasks: Task[];
    projects: Project[];
    onCreate: (data: {
        title: string;
        description: string;
        status: string;
        priority: string;
        project_id: number;
    }) => Promise<void>;
    onUpdate: (
        id: number,
        data: {
            title: string;
            description: string;
            status: string;
            priority: string;
        }
    ) => Promise<void>;
    onDelete: (id: number) => Promise<void>;
}

function Tasks({
    tasks,
    projects,
    onCreate,
    onUpdate,
    onDelete,
}: TasksProps) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("pending");
    const [priority, setPriority] = useState("medium");
    const [projectId, setProjectId] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setStatus("pending");
        setPriority("medium");
        setProjectId("");
        setEditingId(null);
        setShowForm(false);
        setError("");
    };

    const handleEdit = (task: Task) => {
        setEditingId(task.id);
        setTitle(task.title);
        setDescription(task.description || "");
        setStatus(task.status);
        setPriority(task.priority);
        setProjectId(String(task.project_id));
        setShowForm(true);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (editingId !== null) {
                await onUpdate(editingId, {
                    title,
                    description,
                    status,
                    priority,
                });
            } else {
                if (!projectId) {
                    throw new Error("Please select a project.");
                }

                await onCreate({
                    title,
                    description,
                    status,
                    priority,
                    project_id: Number(projectId),
                });
            }

            resetForm();
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await onDelete(id);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Could not delete task."
            );
        }
    };

    const getProjectName = (id: number) => {
        return projects.find((project) => project.id === id)?.name
            || "Unknown project";
    };

    return (
        <div className="space-y-7">
            {/* Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Tasks
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Organize, track and manage your tasks.
                    </p>
                </div>

                <button
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                    disabled={projects.length === 0}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <Plus size={18} />
                    New Task
                </button>
            </div>

            {projects.length === 0 && (
                <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-700">
                    Create a project before adding tasks.
                </p>
            )}

            {/* Task Form */}
            {showForm && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">
                            {editingId !== null ? "Edit Task" : "Create New Task"}
                        </h2>

                        <button onClick={resetForm}>
                            <X size={20} className="text-slate-500" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Task Title
                            </label>
                            <input
                                required
                                minLength={2}
                                maxLength={200}
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="Enter task title"
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Description
                            </label>
                            <textarea
                                rows={3}
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Describe the task..."
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                            />
                        </div>

                        {editingId === null && (
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Project
                                </label>
                                <select
                                    required
                                    value={projectId}
                                    onChange={(e) => setProjectId(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                                >
                                    <option value="">Select a project</option>
                                    {projects.map((project) => (
                                        <option key={project.id} value={project.id}>
                                            {project.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Status
                                </label>
                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Priority
                                </label>
                                <select
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>
                        </div>

                        {error && (
                            <p className="text-sm text-red-600">{error}</p>
                        )}

                        <div className="flex gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                            >
                                <Save size={17} />
                                {loading
                                    ? "Saving..."
                                    : editingId !== null
                                        ? "Update Task"
                                        : "Create Task"}
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="rounded-xl border border-slate-200 px-5 py-3 text-sm text-slate-600"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {/* Tasks List */}
            {tasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                    <ListTodo size={42} className="mx-auto mb-4 text-slate-300" />
                    <h3 className="font-semibold text-slate-800">
                        No tasks yet
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                        Create your first task to get started.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                    <table className="w-full min-w-[750px] text-left">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                            <tr>
                                <th className="px-6 py-4">Task</th>
                                <th className="px-6 py-4">Project</th>
                                <th className="px-6 py-4">Priority</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100">
                            {tasks.map((task) => (
                                <tr key={task.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4">
                                        <p className="font-semibold text-slate-800">
                                            {task.title}
                                        </p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {task.description || "No description"}
                                        </p>
                                    </td>

                                    <td className="px-6 py-4 text-sm text-slate-600">
                                        {getProjectName(task.project_id)}
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700">
                                            {task.priority}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium capitalize text-indigo-700">
                                            {task.status.replace("_", " ")}
                                        </span>
                                    </td>

                                    <td className="px-6 py-4">
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleEdit(task)}
                                                title="Edit task"
                                                className="rounded-lg p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                onClick={() => handleDelete(task.id)}
                                                title="Delete task"
                                                className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Tasks;
