
import { useState } from "react";
import {
    CheckSquare,
    User,
    Mail,
    Lock,
    UserPlus,
} from "lucide-react";

interface RegisterProps {
    onRegister: (
        fullName: string,
        email: string,
        password: string
    ) => Promise<void>;
    onNavigateLogin: () => void;
}

function Register({ onRegister, onNavigateLogin }: RegisterProps) {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            await onRegister(fullName, email, password);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
                <div className="mb-7 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                        <CheckSquare size={30} />
                    </div>

                    <h1 className="text-3xl font-bold text-slate-900">
                        Create Account
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Join TaskFlow and organize your work.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Full Name
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                            <User size={19} className="text-slate-400" />
                            <input
                                type="text"
                                required
                                minLength={2}
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Enter your full name"
                                className="w-full bg-transparent text-sm outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Email Address
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                            <Mail size={19} className="text-slate-400" />
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full bg-transparent text-sm outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Password
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                            <Lock size={19} className="text-slate-400" />
                            <input
                                type="password"
                                required
                                minLength={8}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Minimum 8 characters"
                                className="w-full bg-transparent text-sm outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Confirm Password
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                            <Lock size={19} className="text-slate-400" />
                            <input
                                type="password"
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm your password"
                                className="w-full bg-transparent text-sm outline-none"
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                        {loading ? "Creating account..." : "Create Account"}
                        {!loading && <UserPlus size={18} />}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-500">
                    Already have an account?{" "}
                    <button
                        onClick={onNavigateLogin}
                        className="font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                        Sign In
                    </button>
                </p>
            </div>
        </div>
    );
}

export default Register;
