import { ArrowUpRight, Filter, Globe, ShieldAlert } from "lucide-react";

export default function HorizonScanner() {
    const regulations = [
        {
            id: 1,
            name: "EU AI Act - Final Compromise Text",
            jurisdiction: "European Union",
            type: "Legislative Act",
            impact: "High",
            date: "2024-03-15",
            summary: "Comprehensive classification of AI systems by risk; bans on social scoring and biometric identification.",
            status: "Adopted"
        },
        {
            id: 2,
            name: "SEC Climate Disclosure Rule",
            jurisdiction: "United States",
            type: "Agency Rule",
            impact: "Critical",
            date: "2024-03-06",
            summary: "Mandates disclosure of climate-related risks and GHG emissions for public companies.",
            status: "Pending Enforcement"
        },
        {
            id: 3,
            name: "DORA (Digital Operational Resilience Act)",
            jurisdiction: "EU / Global",
            type: "Regulation",
            impact: "High",
            date: "2024-01-17",
            summary: "Framework for managing ICT risk in the financial sector, including third-party risk management.",
            status: "Implementation Phase"
        },
        {
            id: 4,
            name: "Basel III Endgame Proposal",
            jurisdiction: "Global / US",
            type: "Standards",
            impact: "Medium",
            date: "2024-02-20",
            summary: "Modifications to capital requirements for large banks to strengthen resilience.",
            status: "Consultation"
        }
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">Horizon Scanner™</h1>
                    <p className="text-muted-foreground">Global Regulatory Intelligence & Monitoring</p>
                </div>
                <div className="flex gap-2">
                    <button className="glass-button flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                    <button className="glass-button bg-primary text-primary-foreground border-transparent flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        Global View
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="glass-panel p-4 flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Total Alerts (24h)</span>
                    <span className="text-2xl font-bold">142</span>
                </div>
                <div className="glass-panel p-4 flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">High Impact</span>
                    <span className="text-2xl font-bold text-red-400">8</span>
                </div>
                <div className="glass-panel p-4 flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Action Required</span>
                    <span className="text-2xl font-bold text-accent">3</span>
                </div>
                <div className="glass-panel p-4 flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">Jurisdictions</span>
                    <span className="text-2xl font-bold">12</span>
                </div>
            </div>

            <div className="glass-panel p-6">
                <h2 className="text-lg font-semibold mb-4">Latest Regulatory Updates</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 text-xs text-muted-foreground uppercase tracking-wider">
                                <th className="p-4">Regulation Name</th>
                                <th className="p-4">Jurisdiction</th>
                                <th className="p-4">Impact</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {regulations.map((reg) => (
                                <tr key={reg.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                                    <td className="p-4">
                                        <div className="font-medium text-foreground">{reg.name}</div>
                                        <div className="text-xs text-muted-foreground truncate max-w-xs">{reg.summary}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-white/20" />
                                            {reg.jurisdiction}
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${reg.impact === 'Critical' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                                reg.impact === 'High' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                                                    'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                            }`}>
                                            {reg.impact}
                                        </span>
                                    </td>
                                    <td className="p-4 text-muted-foreground">{reg.status}</td>
                                    <td className="p-4 text-muted-foreground">{reg.date}</td>
                                    <td className="p-4">
                                        <button className="p-2 hover:bg-primary/20 hover:text-primary rounded-md transition-colors">
                                            <ArrowUpRight className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
