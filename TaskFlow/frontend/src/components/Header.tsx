
import { Bell, Search, ChevronDown } from "lucide-react";

interface HeaderProps {
    userName: string;
    userEmail: string;
}

function Header({ userName, userEmail }: HeaderProps) {
    return (
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
            {/* Page Information */}
            <div>
                <h2 className="text-xl font-bold text-slate-800">
                    Welcome back, {userName}!
                </h2>
                <p className="text-sm text-slate-500">
                    Here's what's happening with your workspace.
                </p>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-5">
                <div className="hidden items-center gap-2 rounded-xl bg-slate-100 px-3 py-2 md:flex">
                    <Search size={18} className="text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-32 bg-transparent text-sm outline-none"
                    />
                </div>

                <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100">
                    <Bell size={20} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
                </button>

                <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
                        {userName.charAt(0).toUpperCase()}
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-semibold text-slate-800">
                            {userName}
                        </p>
                        <p className="text-xs text-slate-500">{userEmail}</p>
                    </div>

                    <ChevronDown size={16} className="text-slate-400" />
                </div>
            </div>
        </header>
    );
}

export default Header;
