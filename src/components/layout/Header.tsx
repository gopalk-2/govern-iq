"use client";

import { Bell, Search, ChevronDown } from "lucide-react";

export default function Header() {
    return (
        <header className="header">
            {/* Search Bar */}
            <div className="relative w-[480px] group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-400 transition-colors" />
                <input
                    type="text"
                    placeholder="Search for regulations, policies, or entities..."
                    className="w-full bg-white/5 border border-white/5 rounded-xl py-2.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all placeholder:text-slate-500 shadow-sm"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <span className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded text-slate-500 border border-white/5">⌘K</span>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6">
                <button className="relative p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all group">
                    <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full animate-pulse ring-4 ring-[#020617]" />
                </button>

                <div className="h-8 w-px bg-white/10" />

                <button className="flex items-center gap-3 pl-2 pr-1 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/5 transition-all group">
                    <div className="text-right hidden md:flex flex-col items-end justify-center">
                        <div className="text-xs font-semibold text-white group-hover:text-blue-400 transition-colors">Alex Morgan</div>
                        <div className="text-[10px] text-slate-400">Chief Compliance Officer</div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-lg ring-2 ring-white/5 group-hover:ring-blue-500/30 transition-all shrink-0">
                        AM
                    </div>
                    <ChevronDown className="w-3 h-3 text-slate-500 group-hover:text-white transition-colors" />
                </button>
            </div>
        </header>
    );
}
