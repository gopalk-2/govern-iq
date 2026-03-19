import { BarChart, CheckCircle, Download, FileCheck, ShieldCheck } from "lucide-react";

export default function AuditCert() {
    const reports = [
        { title: "Annual Regulatory Compliance Report 2024", date: "Jan 15, 2025", status: "Certified", type: "X.509 Signed" },
        { title: "DORA Readiness Assessment", date: "Feb 10, 2025", status: "Draft", type: "Internal" },
        { title: "AI System Impact Audit (EU Act)", date: "Mar 01, 2025", status: "Pending Review", type: "External" },
    ];

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">AuditCert™</h1>
                    <p className="text-muted-foreground">Certified Compliance Reporting & Evidence</p>
                </div>
                <button className="glass-button bg-primary text-primary-foreground border-transparent flex items-center gap-2">
                    <FileCheck className="w-4 h-4" />
                    Generate New Report
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-6 flex flex-col items-center justify-center text-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center text-green-400">
                        <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                        <div className="text-3xl font-bold">Ready</div>
                        <div className="text-sm text-muted-foreground">Audit Status</div>
                    </div>
                    <p className="text-xs text-muted-foreground max-w-[200px]">All critical controls are documented and mapped.</p>
                </div>

                <div className="glass-panel p-6 flex flex-col gap-4">
                    <h3 className="font-semibold flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Recent Reports
                    </h3>
                    <div className="flex-col flex gap-2">
                        {reports.map((report, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded bg-white/5 border border-white/5 hover:border-primary/30 transition-colors cursor-pointer group">
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium group-hover:text-primary transition-colors">{report.title}</span>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <span>{report.date}</span>
                                        <span>•</span>
                                        <span>{report.type}</span>
                                    </div>
                                </div>
                                <span className={`text-[10px] px-2 py-0.5 rounded border ${report.status === 'Certified' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                                        report.status === 'Draft' ? 'bg-white/10 text-muted-foreground border-white/20' :
                                            'bg-orange-500/10 text-orange-400 border-orange-500/20'
                                    }`}>
                                    {report.status}
                                </span>
                            </div>
                        ))}
                    </div>
                    <button className="mt-auto text-xs text-center text-primary hover:underline">View All Reports</button>
                </div>

                <div className="glass-panel p-6">
                    <h3 className="font-semibold flex items-center gap-2 mb-4">
                        <BarChart className="w-4 h-4" />
                        Evidence Collection
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-sm">Policy Documents</span>
                            <span className="text-sm font-bold text-green-400">100%</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="w-full h-full bg-green-500" />
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-sm">Technical Controls</span>
                            <span className="text-sm font-bold text-green-400">92%</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="w-[92%] h-full bg-green-500" />
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-sm">Training Records</span>
                            <span className="text-sm font-bold text-orange-400">75%</span>
                        </div>
                        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                            <div className="w-[75%] h-full bg-orange-500" />
                        </div>

                        <div className="p-3 mt-4 rounded bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300">
                            <span className="font-bold block mb-1">Recommendation</span>
                            Automate collection of employee training certificates to improve coverage.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
