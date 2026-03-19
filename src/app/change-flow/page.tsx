import { Calendar, CheckSquare, Clock, MoreHorizontal, Plus } from "lucide-react";

export default function ChangeFlow() {
    const lanes = [
        {
            title: "To Do",
            color: "bg-white/10",
            tasks: [
                { title: "Review Assessment: EU AI Act Article 5", priority: "High", due: "Tomorrow" },
                { title: "Clarify Scope of 'Systemic Risk' definition", priority: "Medium", due: "Feb 28" }
            ]
        },
        {
            title: "In Progress",
            color: "bg-blue-500/10 border-blue-500/20",
            tasks: [
                { title: "Map Controls for DORA ICT Risk Mgmt", priority: "Critical", due: "Today" }
            ]
        },
        {
            title: "Review",
            color: "bg-orange-500/10 border-orange-500/20",
            tasks: [
                { title: "Policy Update: Data Privacy & Ethics", priority: "High", due: "Review Pending" }
            ]
        },
        {
            title: "Done",
            color: "bg-green-500/10 border-green-500/20",
            tasks: [
                { title: "Q1 Impact Assessment Report", priority: "Low", due: "Completed" }
            ]
        }
    ];

    return (
        <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold">ChangeFlow™</h1>
                    <p className="text-muted-foreground">Compliance Orchestration & Workflow</p>
                </div>
                <button className="glass-button bg-primary text-primary-foreground border-transparent flex items-center gap-2">
                    <Plus className="w-4 h-4" />
                    New Task
                </button>
            </div>

            <div className="flex gap-6 h-full overflow-x-auto pb-4">
                {lanes.map((lane) => (
                    <div key={lane.title} className="w-80 shrink-0 flex flex-col gap-4">
                        <div className={`p-3 rounded-lg border border-transparent ${lane.color} flex justify-between items-center`}>
                            <span className="font-semibold text-sm">{lane.title}</span>
                            <span className="text-xs bg-black/20 px-2 py-0.5 rounded text-muted-foreground">{lane.tasks.length}</span>
                        </div>

                        <div className="flex flex-col gap-3">
                            {lane.tasks.map((task, i) => (
                                <div key={i} className="glass-panel p-4 cursor-pointer hover:border-primary/50 transition-colors group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`text-[10px] px-2 py-0.5 rounded border ${task.priority === 'Critical' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                                                task.priority === 'High' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                                    'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                            }`}>
                                            {task.priority}
                                        </span>
                                        <button className="text-muted-foreground hover:text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <h4 className="text-sm font-medium mb-3 leading-snug">{task.title}</h4>

                                    <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-white/5">
                                        <div className="flex items-center gap-1.5">
                                            <Clock className="w-3.5 h-3.5" />
                                            {task.due}
                                        </div>
                                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-[8px] text-white font-bold ring-1 ring-white/20">
                                            JS
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button className="p-2 border border-dashed border-white/10 rounded-lg text-xs text-muted-foreground hover:bg-white/5 hover:text-white transition-colors">
                                + Add Task
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
