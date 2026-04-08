import { Brain, Zap, Target, TrendingUp, ArrowUpRight, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  const stats = [
    { label: "Active Agents", value: "4", icon: Brain, change: "+1" },
    { label: "Tasks Completed", value: "127", icon: Target, change: "+12" },
    { label: "Avg Response", value: "2.3s", icon: Zap, change: "-0.4s" },
    { label: "Success Rate", value: "94%", icon: TrendingUp, change: "+2.1%" },
  ];

  const agents = [
    { name: "Planner", status: "active", tasks: 32, color: "bg-agent-planner" },
    { name: "Researcher", status: "active", tasks: 28, color: "bg-agent-researcher" },
    { name: "Coder", status: "active", tasks: 41, color: "bg-agent-coder" },
    { name: "Reviewer", status: "idle", tasks: 26, color: "bg-agent-reviewer" },
  ];

  const recentTasks = [
    { id: 1, task: "Generate API endpoint for user auth", status: "completed", agent: "Coder", time: "2m ago" },
    { id: 2, task: "Debug memory leak in data processing", status: "in-progress", agent: "Reviewer", time: "5m ago" },
    { id: 3, task: "Research async operation best practices", status: "completed", agent: "Researcher", time: "12m ago" },
    { id: 4, task: "Plan microservice architecture migration", status: "completed", agent: "Planner", time: "1h ago" },
  ];

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-xs md:text-sm text-muted-foreground mt-0.5">Monitor your AI pipeline performance</p>
        </div>
        <Button size="sm" className="bg-gradient-hero hover:opacity-90 shadow-sm shadow-primary/20 text-xs">
          <Zap className="mr-1.5 h-3.5 w-3.5" />
          New Task
        </Button>
      </div>

      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card
            key={stat.label}
            className="group relative overflow-hidden p-4 glass hover:shadow-elevated transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: "backwards" }}
          >
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[10px] md:text-xs font-semibold text-muted-foreground uppercase tracking-wider truncate">{stat.label}</p>
                <p className="text-2xl md:text-3xl font-extrabold mt-1 tracking-tight">{stat.value}</p>
                <div className="flex items-center gap-1 mt-1.5">
                  <ArrowUpRight className="h-3 w-3 text-success" />
                  <span className="text-[10px] font-bold text-success">{stat.change}</span>
                </div>
              </div>
              <div className="p-2 rounded-xl bg-secondary group-hover:bg-primary/10 transition-colors shrink-0">
                <stat.icon className="h-4 w-4 text-primary" />
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-hero opacity-0 group-hover:opacity-100 transition-opacity" />
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-2 p-4 md:p-5 glass hover:shadow-elevated transition-all animate-fade-in-up" style={{ animationDelay: "320ms", animationFillMode: "backwards" }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Active Agents</h3>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="space-y-2">
            {agents.map((agent) => (
              <div key={agent.name} className="flex items-center justify-between p-2.5 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${agent.color} ${agent.status === "active" ? "animate-pulse" : "opacity-40"}`} />
                  <span className="text-sm font-semibold">{agent.name}</span>
                  <span className="text-[10px] text-muted-foreground">{agent.tasks}</span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                  agent.status === "active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
                }`}>{agent.status}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-3 p-4 md:p-5 glass hover:shadow-elevated transition-all animate-fade-in-up" style={{ animationDelay: "400ms", animationFillMode: "backwards" }}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Recent Tasks</h3>
            <Button variant="ghost" size="sm" className="text-xs text-primary hover:text-primary font-semibold h-7">View All</Button>
          </div>
          <div className="space-y-1.5">
            {recentTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-secondary/50 transition-colors cursor-pointer group">
                <div className={`w-1.5 h-7 rounded-full shrink-0 ${task.status === "completed" ? "bg-success" : "bg-warning"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs md:text-sm font-medium truncate group-hover:text-primary transition-colors">{task.task}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">{task.agent}</span>
                    <span className="text-muted-foreground/30">·</span>
                    <span className="text-[10px] text-muted-foreground">{task.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
