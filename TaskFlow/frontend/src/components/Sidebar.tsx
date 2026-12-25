import {
    LayoutDashboard,
    FolderKanban,
    ListTodo,
    Settings,
    LogOut,
    CheckSquare,
} from "lucide-react";
interface SidebarProps {
    activePage: string;
    onNavigate: (page: string) => void;
    onLogout: () => void;
}

function Sidebar({
    activePage,
    onNavigate,
    onLogout,
}: SidebarProps) {
    const menuItems = [
        { name: "Dashboard", icon: LayoutDashboard },
        { name: "Projects", icon: FolderKanban },
        { name: "Tasks", icon: ListTodo },
    ];

    return (
        <aside className="flex h-screen w-64 flex-col border-r border-slate-800 bg-slate-950 text-white">
            {/* Logo */}
            <div className="flex items-center gap-3 border-b border-slate-800 px-6 py-6">
                <div className="rounded-xl bg-indigo-600 p-2">
                    <CheckSquare size={22} />
                </div>

                <div>
                    <h1 className="text-xl font-bold">TaskFlow</h1>
                    <p className="text-xs text-slate-400">Workspace</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-2 px-4 py-6">
                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Menu
                </p>

                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activePage === item.name;

                    return (
                        <button
                            key={item.name}
                            onClick={() => onNavigate(item.name)}
                            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${isActive
                                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-950/40"
                                : "text-slate-400 hover:bg-slate-900 hover:text-white"
                                }`}
                        >
                            <Icon size={19} />
                            {item.name}
                        </button>
                    );
                })}
            </nav>

            {/* Bottom Navigation */}
            <div className="space-y-2 border-t border-slate-800 p-4">
                <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-400 hover:bg-slate-900 hover:text-white">
                    <Settings size={19} />
                    Settings
                </button>

                <button
                    onClick={onLogout}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-400 hover:bg-red-950/40"
                >
                    <LogOut size={19} />
                    Logout
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
