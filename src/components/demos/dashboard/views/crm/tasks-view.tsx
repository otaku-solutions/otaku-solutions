"use client";

import { CheckSquare, Clock, AlertCircle, Calendar, Plus, Filter, CheckCircle2 } from "lucide-react";
import { StatCard } from "../../shared/stat-card";
import { tasks as allTasks, type Task } from "@/lib/demo-data/crm-data";

// Extended task data
const taskStats = [
  { title: "Total Tasks", value: "48", change: 5.2, isPositive: true },
  { title: "Completed", value: "32", change: 12.5, isPositive: true },
  { title: "In Progress", value: "12", change: 3.1, isPositive: true },
  { title: "Overdue", value: "4", change: -2.3, isPositive: true },
];

// Extended tasks with more data
const extendedTasks: (Task & { assignee: string; category: string })[] = [
  ...allTasks.map(t => ({ ...t, assignee: "You", category: "Sales" })),
  {
    id: "6",
    title: "Prepare sales presentation",
    description: "Q4 review deck",
    completed: false,
    priority: "high",
    dueDate: "Today",
    assignee: "You",
    category: "Sales"
  },
  {
    id: "7",
    title: "Review marketing campaign",
    description: "New lead gen campaign",
    completed: true,
    priority: "medium",
    dueDate: "Yesterday",
    assignee: "Marketing",
    category: "Marketing"
  },
  {
    id: "8",
    title: "Client onboarding call",
    description: "New enterprise client",
    completed: false,
    priority: "high",
    dueDate: "Tomorrow",
    assignee: "You",
    category: "Onboarding"
  },
];

const upcomingDeadlines = [
  { task: "Follow up with Acme Corp", date: "Today", priority: "high" },
  { task: "Schedule demo with TechStart", date: "Tomorrow", priority: "high" },
  { task: "Prepare sales presentation", date: "Today", priority: "high" },
  { task: "Client onboarding call", date: "Tomorrow", priority: "high" },
  { task: "Weekly team sync", date: "Wed", priority: "medium" },
];

const categoryStats = [
  { category: "Sales", count: 18, color: "hsl(var(--primary))" },
  { category: "Marketing", count: 12, color: "hsl(var(--accent))" },
  { category: "Onboarding", count: 8, color: "hsl(var(--success))" },
  { category: "Support", count: 10, color: "hsl(var(--warning))" },
];

const priorityColors = {
  high: "bg-destructive/10 text-destructive border-destructive/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-success/10 text-success border-success/20",
};

export function CRMTasksView() {
  const completedTasks = extendedTasks.filter(t => t.completed);
  const pendingTasks = extendedTasks.filter(t => !t.completed);
  const highPriorityTasks = pendingTasks.filter(t => t.priority === "high");

  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {taskStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? CheckSquare : index === 1 ? CheckCircle2 : index === 2 ? Clock : AlertCircle}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 3 ? "warning" : index === 1 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="animate-item opacity-0 flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Add Task
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Filter className="w-4 h-4" />
          Filter
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Calendar className="w-4 h-4" />
          Calendar View
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Task Lists */}
        <div className="lg:col-span-8 space-y-4">
          {/* High Priority */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-5 h-5 text-destructive" />
              <h3 className="font-semibold text-text-primary">High Priority</h3>
              <span className="px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs">
                {highPriorityTasks.length}
              </span>
            </div>
            <div className="space-y-2">
              {highPriorityTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-surface-light hover:bg-surface-light/80 transition-colors"
                >
                  <div className="w-5 h-5 rounded border-2 border-destructive/50 flex items-center justify-center">
                    {task.completed && <CheckCircle2 className="w-4 h-4 text-destructive" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary">{task.title}</p>
                    <p className="text-xs text-text-muted">{task.description}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs border ${priorityColors[task.priority]}`}>
                    {task.dueDate}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* All Tasks */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-text-primary">All Tasks</h3>
              <span className="text-xs text-text-muted">{pendingTasks.length} pending</span>
            </div>
            <div className="space-y-2">
              {pendingTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-surface-light hover:bg-surface-light/80 transition-colors group"
                >
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    task.priority === "high" ? "border-destructive/50" :
                    task.priority === "medium" ? "border-warning/50" : "border-success/50"
                  }`}>
                    {task.completed && <CheckCircle2 className="w-4 h-4 text-success" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text-primary">{task.title}</p>
                      <span className={`px-2 py-0.5 rounded text-xs border ${priorityColors[task.priority]}`}>
                        {task.priority}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted">{task.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-text-muted">{task.dueDate}</p>
                    <p className="text-xs text-text-muted">{task.assignee}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Completed Tasks */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-success" />
              <h3 className="font-semibold text-text-primary">Completed</h3>
              <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-xs">
                {completedTasks.length}
              </span>
            </div>
            <div className="space-y-2">
              {completedTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-surface-light opacity-60"
                >
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-text-primary line-through">{task.title}</p>
                    <p className="text-xs text-text-muted">{task.description}</p>
                  </div>
                  <span className="text-xs text-text-muted">{task.dueDate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          {/* Upcoming Deadlines */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-text-primary">Upcoming</h3>
            </div>
            <div className="space-y-3">
              {upcomingDeadlines.map((deadline, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    deadline.priority === "high" ? "bg-destructive" : "bg-warning"
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm text-text-primary">{deadline.task}</p>
                  </div>
                  <span className="text-xs text-text-muted">{deadline.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
            <h3 className="font-semibold text-text-primary mb-4">By Category</h3>
            <div className="space-y-3">
              {categoryStats.map((cat) => (
                <div key={cat.category} className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="flex-1 text-sm text-text-primary">{cat.category}</span>
                  <span className="text-sm font-medium text-text-primary">{cat.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Progress */}
          <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border text-center">
            <p className="text-4xl font-bold text-text-primary mb-2">67%</p>
            <p className="text-sm text-text-muted mb-4">Tasks Completed</p>
            <div className="h-2 bg-surface-light rounded-full overflow-hidden">
              <div className="h-full bg-success rounded-full" style={{ width: "67%" }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
