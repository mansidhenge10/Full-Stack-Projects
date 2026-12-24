
import type { LucideIcon } from "lucide-react";
import { TrendingUp } from "lucide-react";

interface StatCardProps {
    title: string;
    value: number;
    icon: LucideIcon;
    color: string;
    description: string;
}

function StatCard({
    title,
    value,
    icon: Icon,
    color,
    description,
}: StatCardProps) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">{title}</p>

                    <h3 className="mt-3 text-3xl font-bold text-slate-900">
                        {value}
                    </h3>
                </div>

                <div className={`rounded-xl p-3 ${color}`}>
                    <Icon size={24} />
                </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm">
                <TrendingUp size={16} className="text-emerald-600" />
                <span className="text-slate-500">{description}</span>
            </div>
        </div>
    );
}

export default StatCard;
