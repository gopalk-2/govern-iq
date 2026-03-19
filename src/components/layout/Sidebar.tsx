"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    CreditCard,
    LayoutDashboard,
    FileText,
    GitBranch,
    ShieldCheck,
    Gavel,
    Settings
} from "lucide-react";
import clsx from "clsx";

const navItems = [
    { name: "Horizon Scanner", href: "/horizon-scanner", icon: LayoutDashboard },
    { name: "ImpactIQ", href: "/impact-iq", icon: FileText },
    { name: "ChangeFlow", href: "/change-flow", icon: GitBranch },
    { name: "AuditCert", href: "/audit-cert", icon: ShieldCheck },
    { name: "EnforceIQ", href: "/enforce-iq", icon: Gavel },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="sidebar shadow-2xl">
            <div className="p-8 pb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <span className="font-bold text-white text-lg">G</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-bold tracking-tight text-white leading-none">
                            GovernIQ
                        </span>
                        <span className="text-[10px] text-blue-200/60 font-medium tracking-wide mt-1">
                            ENTERPRISE EDITION
                        </span>
                    </div>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4">
                <div className="space-y-1">
                    <Link
                        href="/"
                        className={clsx(
                            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group",
                            pathname === "/"
                                ? "bg-primary/10 text-white border border-primary/20 shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                                : "text-slate-400 hover:text-white hover:bg-white/5"
                        )}
                    >
                        <LayoutDashboard className={clsx("w-5 h-5", pathname === "/" ? "text-blue-400" : "text-slate-500 group-hover:text-blue-400 transition-colors")} />
                        <span className="font-medium text-sm">Overview</span>
                    </Link>

                    <div className="py-6 px-4">
                        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    </div>

                    <div className="px-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">
                        Platform Modules
                    </div>

                    <ul className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={clsx(
                                            "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 group relative overflow-hidden",
                                            isActive
                                                ? "bg-gradient-to-r from-blue-500/10 to-transparent text-white border-l-2 border-blue-500"
                                                : "text-slate-400 hover:text-white hover:bg-white/5"
                                        )}
                                    >
                                        <item.icon className={clsx("w-5 h-5 transition-colors duration-300", isActive ? "text-blue-400" : "text-slate-500 group-hover:text-blue-300")} />
                                        <span className="font-medium text-sm z-10">{item.name}</span>
                                        {isActive && <div className="absolute inset-0 bg-blue-400/5 blur-lg -z-0" />}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </nav>

            <div className="p-6 border-t border-white/5 bg-black/20">
                <button className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-slate-400 bg-white/5 hover:bg-white/10 hover:text-white transition-all group">
                    <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                    <span className="font-medium text-sm">System Settings</span>
                </button>
            </div>
        </aside>
    );
}
