import { ArrowRight, CheckCircle2, FileText, RefreshCw, Shield } from "lucide-react";

export default function ImpactIQ() {
    const mappings = [
        {
            id: 1,
            regulation_section: "Article 5: Prohibited AI Practices",
            source: "EU AI Act",
            obligation: "Ensure no AI systems use subliminal techniques to distort behavior.",
            control: "AI Ethics Policy v2.1 - Section 4.3",
            status: "Mapped",
            confidence: "98%"
        },
        {
            id: 2,
            regulation_section: "Article 10: Data Governance",
            source: "EU AI Act",
            obligation: "Training, validation, and testing data sets must be relevant and representative.",
            control: "Data Governance Standard - DGS-2023-08",
            status: "Gap Detected",
            confidence: "Low"
        },
        {
            id: 3,
            regulation_section: "Rule 203: Climate Risk Disclosure",
            source: "SEC Climate Rule",
            obligation: "Disclose Scope 1 and Scope 2 emissions within annual reports.",
            control: "ESG Reporting Framework - Global",
            status: "Mapped",
            confidence: "95%"
        }
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">ImpactIQ™</h1>
                    <p className="text-muted-foreground">Regulatory Obligation Mapping & Analysis</p>
                </div>
                <div className="flex gap-2">
                    <button className="glass-button bg-primary text-primary-foreground border-transparent flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Run Analysis
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left: Source Document Viewer */}
                <div className="glass-panel p-6 flex flex-col h-[600px]">
                    <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                        <div className="flex items-center gap-2">
                            <FileText className="w-5 h-5 text-accent" />
                            <h3 className="font-semibold">Regulation Source</h3>
                        </div>
                        <select className="bg-white/5 border border-white/10 rounded px-2 py-1 text-sm text-foreground">
                            <option>EU AI Act (Final Text)</option>
                        </select>
                    </div>

                    <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-sm leading-relaxed text-muted-foreground">
                        <div className="p-3 bg-white/5 rounded border border-white/10 border-l-4 border-l-primary">
                            <span className="text-xs font-bold text-primary block mb-1">Article 5.1(a)</span>
                            The placing on the market, putting into service or use of an AI system that deploys subliminal techniques beyond a person’s consciousness in order to materially distort a person’s behaviour.
                        </div>
                        <div className="p-3 bg-white/5 rounded border border-white/10 hover:border-accent transition-colors">
                            <span className="text-xs font-bold text-foreground block mb-1">Article 10.2</span>
                            Training, validation and testing data sets shall be subject to appropriate data governance and management practices.
                        </div>
                        <div className="p-3 bg-white/5 rounded border border-white/10 border-l-4 border-l-orange-500">
                            <span className="text-xs font-bold text-orange-500 block mb-1">Article 13.1</span>
                            High-risk AI systems shall be designed and developed in such a way to ensure that their operation is sufficiently transparent to enable users to interpret the system&apos;s output and use it appropriately.
                        </div>
                        <p>...</p>
                    </div>
                </div>

                {/* Right: Mapping & Controls */}
                <div className="glass-panel p-6 flex flex-col h-[600px] gap-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <Shield className="w-5 h-5 text-green-400" />
                        Internal Control Mapping
                    </h3>

                    <div className="flex-1 overflow-y-auto space-y-4">
                        {mappings.map((item) => (
                            <div key={item.id} className="p-4 rounded-lg bg-white/5 border border-white/10 flex flex-col gap-3">
                                <div className="flex justify-between items-start">
                                    <span className="text-xs font-bold bg-white/10 px-2 py-1 rounded text-muted-foreground">{item.source} - {item.regulation_section}</span>
                                    <span className={`text-xs px-2 py-1 rounded-full border ${item.status === 'Mapped'
                                            ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                            : 'bg-red-500/10 text-red-400 border-red-500/20'
                                        }`}>
                                        {item.status}
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    <div className="flex-1">
                                        <div className="text-sm text-foreground mb-1">Obligation</div>
                                        <div className="text-xs text-muted-foreground">{item.obligation}</div>
                                    </div>
                                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                                    <div className="flex-1">
                                        <div className="text-sm text-foreground mb-1">Internal Control</div>
                                        <div className="text-xs text-muted-foreground">{item.control}</div>
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                                    <span className="text-xs text-muted-foreground">AI Confidence: <span className="text-white">{item.confidence}</span></span>
                                    <div className="flex gap-2">
                                        <button className="p-1.5 hover:bg-green-500/20 rounded text-green-400">
                                            <CheckCircle2 className="w-4 h-4" />
                                        </button>
                                        <button className="text-xs hover:underline text-primary">Edit Mapping</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
