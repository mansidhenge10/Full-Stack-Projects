
import { useState } from "react";
import {
    FolderKanban,
    Plus,
    Pencil,
    Trash2,
    X,
    Save,
} from "lucide-react";

interface Project {
    id: number;
    name: string;
    description: string | null;
    owner_id: number;
    created_at: string;
}

interface ProjectsProps {
    projects: Project[];
    onCreate: (name: string, description: string) => Promise<void>;
    onUpdate: (
        id: number,
        name: string,
        description: string
    ) => Promise<void>;
    onDelete: (id: number) => Promise<void>;
}

function Projects({
    projects,
    onCreate,
    onUpdate,
    onDelete,
}: ProjectsProps) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const resetForm = () => {
        setName("");
        setDescription("");
        setEditingId(null);
        setShowForm(false);
        setError("");
    };

    const handleEdit = (project: Project) => {
        setEditingId(project.id);
        setName(project.name);
        setDescription(project.description || "");
        setShowForm(true);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (editingId !== null) {
                await onUpdate(editingId, name, description);
            } else {
                await onCreate(name, description);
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
        if (!window.confirm("Are you sure you want to delete this project?")) {
            return;
        }

        try {
            await onDelete(id);
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Could not delete project."
            );
        }
    };

    return (
        <div className="space-y-7">
            {/* Heading */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        Projects
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Create and manage your workspace projects.
                    </p>
                </div>

                <button
                    onClick={() => {
                        resetForm();
                        setShowForm(true);
                    }}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    New Project
                </button>
            </div>

            {/* Project Form */}
            {showForm && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-slate-900">
                            {editingId !== null ? "Edit Project" : "Create New Project"}
                        </h2>

                        <button
                            onClick={resetForm}
                            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">
                                Project Name
                            </label>
                            <input
                                required
                                minLength={2}
                                maxLength={150}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter project name"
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
                                placeholder="Describe your project..."
                                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                            />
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
                                        ? "Update Project"
                                        : "Create Project"}
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </section>
            )}

            {/* Project Cards */}
            {projects.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                    <FolderKanban
                        size={42}
                        className="mx-auto mb-4 text-slate-300"
                    />
                    <h3 className="font-semibold text-slate-800">
                        No projects yet
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                        Create your first project to get started.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                        >
                            <div className="mb-5 flex items-start justify-between">
                                <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
                                    <FolderKanban size={23} />
                                </div>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(project)}
                                        title="Edit project"
                                        className="rounded-lg p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        onClick={() => handleDelete(project.id)}
                                        title="Delete project"
                                        className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>

                            <h3 className="text-lg font-bold text-slate-900">
                                {project.name}
                            </h3>

                            <p className="mt-2 min-h-10 text-sm text-slate-500">
                                {project.description || "No description provided."}
                            </p>

                            <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-400">
                                Created:{" "}
                                {new Date(project.created_at).toLocaleDateString()}
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Projects;
