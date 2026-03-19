"use client";

import { AlertTriangle, TrendingUp, DollarSign, Search, ShieldAlert, ArrowUpRight } from "lucide-react";

export default function EnforceIQ() {
    const actions = [
        {
            company: "Megabank Corp",
            regulator: "SEC",
            penalty: "$125,000,000",
            reason: "Recordkeeping failures (WhatsApp communications)",
            date: "Jan 12, 2025",
            riskLevel: "Critical"
        },
        {
            company: "FinTech Sol",
            regulator: "CFPB",
            penalty: "$12,000,000",
            reason: "Deceptive marketing practices",
            date: "Feb 03, 2025",
            riskLevel: "High"
        },
        {
            company: "Global Insurer Ltd",
            regulator: "NYDFS",
            penalty: "$5,000,000",
            reason: "Cybersecurity violations",
            date: "Feb 15, 2025",
            riskLevel: "Medium"
        }
    ];

    return (
        <div className="flex flex-col gap-8 pb-10">
            {/* Page Header */}
            <div className="flex items-end justify-between">
                <div className="space-y-1">
                    <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        EnforceIQ™
                    </h1>
                    <p className="text-slate-400 text-lg">Enforcement Intelligence & Market Signals</p>
                </div>
                <div className="flex gap-3">
                    <button className="glass-button">
                        Export Report
                    </button>
                    <button className="glass-button button-primary">
                        Configure Alerts
                    </button>
                </div>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-panel p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100" />
                    <div className="relative z-10">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Penalties (YTD)</span>
                        <div className="flex items-end gap-3 mt-2">
                            <span className="text-3xl font-bold text-white">$2.4B</span>
                            <span className="text-xs font-medium text-red-400 flex items-center gap-1 bg-red-400/10 px-1.5 py-0.5 rounded mb-1">
                                <TrendingUp className="w-3 h-3" />
                                +12%
                            </span>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100" />
                    <div className="relative z-10">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Actions</span>
                        <div className="flex items-end gap-3 mt-2">
                            <span className="text-3xl font-bold text-white">45</span>
                            <span className="text-xs font-medium text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded mb-1">
                                Global
                            </span>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100" />
                    <div className="relative z-10">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Top Regulator</span>
                        <div className="flex items-end gap-3 mt-2">
                            <span className="text-3xl font-bold text-white">SEC</span>
                            <span className="text-xs text-slate-500 mb-1">
                                32 Actions
                            </span>
                        </div>
                    </div>
                </div>

                <div className="glass-panel p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-50 group-hover:opacity-100" />
                    <div className="relative z-10">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg. Penalty</span>
                        <div className="flex items-end gap-3 mt-2">
                            <span className="text-3xl font-bold text-white">$15M</span>
                            <span className="text-xs font-medium text-red-400 flex items-center gap-1 bg-red-400/10 px-1.5 py-0.5 rounded mb-1">
                                High Risk
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Table */}
                <div className="lg:col-span-2 glass-panel flex flex-col">
                    <div className="p-6 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-lg font-semibold flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-orange-400" />
                            Recent Enforcement Actions
                        </h2>
                        <button className="text-xs text-blue-400 hover:text-blue-300 font-medium transition-colors">
                            View All Actions
                        </button>
                    </div>

                    <div className="p-0 overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-white/5 border-b border-white/5">
                                    <th className="pl-6 py-3 text-xs uppercase text-slate-400 font-semibold tracking-wider">Respondent</th>
                                    <th className="py-3 text-xs uppercase text-slate-400 font-semibold tracking-wider">Regulator</th>
                                    <th className="py-3 text-xs uppercase text-slate-400 font-semibold tracking-wider">Penalty</th>
                                    <th className="py-3 text-xs uppercase text-slate-400 font-semibold tracking-wider">Reason</th>
                                    <th className="py-3 text-xs uppercase text-slate-400 font-semibold tracking-wider">Date</th>
                                    <th className="py-3"></th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {actions.map((action, i) => (
                                    <tr key={i} className="group hover:bg-white/[0.02] transition-colors border-b border-white/5 last:border-0">
                                        <td className="pl-6 py-4 whitespace-nowrap">
                                            <div className="font-medium text-white">{action.company}</div>
                                            <div className="text-[10px] uppercase tracking-wide opacity-60 mt-0.5 flex items-center gap-1">
                                                <span className={`w-1.5 h-1.5 rounded-full ${action.riskLevel === 'Critical' ? 'bg-red-500' : 'bg-orange-500'}`} />
                                                {action.riskLevel} Risk
                                            </div>
                                        </td>
                                        <td className="py-4 text-slate-300 whitespace-nowrap">{action.regulator}</td>
                                        <td className="py-4 font-mono text-white font-medium whitespace-nowrap">{action.penalty}</td>
                                        <td className="py-4 text-slate-400 max-w-[200px] truncate" title={action.reason}>
                                            {action.reason}
                                        </td>
                                        <td className="py-4 text-slate-500 whitespace-nowrap">{action.date}</td>
                                        <td className="pr-6 py-4 text-right opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                                                <ArrowUpRight className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Column - Insights */}
                <div className="flex flex-col gap-6">
                    <div className="glass-panel p-6">
                        <h3 className="font-semibold mb-6 text-white flex items-center gap-2">
                            <ShieldAlert className="w-4 h-4 text-blue-400" />
                            Critical Insights
                        </h3>

                        <div className="space-y-6">
                            <div className="relative pl-4 border-l-2 border-red-500/50">
                                <h4 className="text-sm font-semibold text-white mb-1">Recordkeeping Crackdown</h4>
                                <p className="text-xs text-slate-400 leading-relaxed mb-3">
                                    SEC fines for off-channel communications have exceeded $2B. Focus has shifted from banks to investment advisers.
                                </p>
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <div className="bg-red-500 w-[75%] h-full rounded-full" />
                                </div>
                                <div className="mt-1 flex justify-between text-[10px] text-slate-500 font-medium">
                                    <span>Risk Exposure</span>
                                    <span className="text-red-400">Critical (75%)</span>
                                </div>
                            </div>

                            <div className="relative pl-4 border-l-2 border-orange-500/50">
                                <h4 className="text-sm font-semibold text-white mb-1">Marketing Rules</h4>
                                <p className="text-xs text-slate-400 leading-relaxed mb-3">
                                    Hypothetical performance claims are under high scrutiny.
                                </p>
                                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                                    <div className="bg-orange-500 w-[45%] h-full rounded-full" />
                                </div>
                                <div className="mt-1 flex justify-between text-[10px] text-slate-500 font-medium">
                                    <span>Risk Exposure</span>
                                    <span className="text-orange-400">High (45%)</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass-panel p-1 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/30">
                        <div className="bg-[#020617]/80 backdrop-blur-xl p-5 rounded-[calc(var(--radius)-4px)]">
                            <h4 className="font-bold text-blue-400 mb-2 text-sm">Action Required</h4>
                            <p className="text-xs text-slate-300 mb-4">
                                New &quot;Communication Policy v4.0&quot; draft is recommended based on recent enforcement trends.
                            </p>
                            <button className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-lg transition-colors shadow-lg shadow-blue-600/20">
                                Review Generated Policy
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
