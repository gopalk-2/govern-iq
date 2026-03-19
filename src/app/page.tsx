export default function Home() {
  return (
    <div className="flex flex-col gap-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-foreground">Welcome back, Alex.</h1>
        <p className="text-muted-foreground">Here is your regulatory compliance overview for today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric Cards */}
        <div className="glass-panel p-6 flex flex-col gap-2 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            {/* Icon placeholder or decorative element */}
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">Compliance Score</h3>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-foreground">98.5%</span>
            <span className="text-sm text-green-400 mb-1">+2.4%</span>
          </div>
          <div className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-green-500 to-emerald-400 w-[98.5%]" />
          </div>
        </div>

        <div className="glass-panel p-6 flex flex-col gap-2">
          <h3 className="text-sm font-medium text-muted-foreground">Pending Obligations</h3>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-foreground">12</span>
            <span className="text-sm text-orange-400 mb-1">Attention needed</span>
          </div>
          <div className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 w-[40%]" />
          </div>
        </div>

        <div className="glass-panel p-6 flex flex-col gap-2">
          <h3 className="text-sm font-medium text-muted-foreground">New Regulations</h3>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-bold text-foreground">5</span>
            <span className="text-sm text-blue-400 mb-1">This week</span>
          </div>
          <div className="w-full h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 w-[20%]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Main Dashboard Widgets */}
        <div className="glass-panel p-6 min-h-[400px]">
          <h2 className="text-lg font-semibold mb-6">Regulatory Heatmap</h2>
          <div className="flex items-center justify-center h-[300px] border-2 border-dashed border-white/5 rounded-lg bg-white/5 text-muted-foreground">
            Interactive Map Visualization Component
          </div>
        </div>

        <div className="glass-panel p-6 min-h-[400px]">
          <h2 className="text-lg font-semibold mb-6">Recent Alerts</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                <div className="w-2 h-2 mt-2 rounded-full bg-red-500 shrink-0" />
                <div>
                  <h4 className="text-sm font-medium text-foreground">EU AI Act: Final Compromise Text Published</h4>
                  <p className="text-xs text-muted-foreground mt-1">European Parliament • High Priority</p>
                </div>
                <div className="ml-auto text-xs text-muted-foreground">2h ago</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
