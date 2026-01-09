"use client";

import { Calendar, Clock, FileText, Edit, Trash2, Play, MoreHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Schedule stats
const scheduleStats = [
  { title: "Scheduled", value: "12", change: 5, isPositive: true },
  { title: "This Week", value: "4", change: 2, isPositive: true },
  { title: "Next Week", value: "5", change: 3, isPositive: true },
  { title: "Pending Review", value: "3", change: 1, isPositive: false },
];

// Scheduled posts
const scheduledPosts = [
  { id: 1, title: "Weekly Newsletter", platform: "Email", date: "Dec 18, 2024", time: "9:00 AM", status: "scheduled", author: "Sarah Chen" },
  { id: 2, title: "Product Update Video", platform: "YouTube", date: "Dec 19, 2024", time: "2:00 PM", status: "scheduled", author: "Mike Johnson" },
  { id: 3, title: "Industry Report 2025", platform: "Blog", date: "Dec 20, 2024", time: "10:00 AM", status: "pending", author: "Emma Wilson" },
  { id: 4, title: "Social Media Campaign", platform: "Twitter", date: "Dec 21, 2024", time: "12:00 PM", status: "scheduled", author: "Alex Kim" },
  { id: 5, title: "Webinar Announcement", platform: "LinkedIn", date: "Dec 22, 2024", time: "3:00 PM", status: "scheduled", author: "Sarah Chen" },
  { id: 6, title: "Year in Review", platform: "Blog", date: "Dec 28, 2024", time: "9:00 AM", status: "pending", author: "Mike Johnson" },
  { id: 7, title: "New Year Message", platform: "Email", date: "Jan 1, 2025", time: "12:00 AM", status: "scheduled", author: "Emma Wilson" },
  { id: 8, title: "Q1 Goals Announcement", platform: "Blog", date: "Jan 2, 2025", time: "10:00 AM", status: "pending", author: "Alex Kim" },
];

// Calendar days (simplified)
const calendarDays = [
  { date: 16, posts: 0 },
  { date: 17, posts: 0 },
  { date: 18, posts: 1 },
  { date: 19, posts: 1 },
  { date: 20, posts: 1 },
  { date: 21, posts: 1 },
  { date: 22, posts: 1 },
];

// Platform icons mapping
const platformColors: Record<string, string> = {
  Email: "bg-primary/10 text-primary",
  YouTube: "bg-destructive/10 text-destructive",
  Blog: "bg-success/10 text-success",
  Twitter: "bg-accent/10 text-accent",
  LinkedIn: "bg-blue-500/10 text-blue-500" };

export function ContentHubScheduledView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {scheduleStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? Calendar : index === 3 ? Clock : FileText}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : index === 3 ? "warning" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Calendar View */}
        <div className="animate-item opacity-0 lg:col-span-8 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg hover:bg-surface-light transition-colors">
                <ChevronLeft className="w-5 h-5 text-text-muted" />
              </button>
              <h3 className="font-semibold text-text-primary">December 2024</h3>
              <button className="p-2 rounded-lg hover:bg-surface-light transition-colors">
                <ChevronRight className="w-5 h-5 text-text-muted" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-lg bg-surface-light text-sm text-text-muted hover:text-text-primary transition-colors">
                Week
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-primary/10 text-sm text-primary font-medium">
                Month
              </button>
            </div>
          </div>

          {/* Calendar Grid Header */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center text-xs font-medium text-text-muted py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty cells for alignment */}
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((day) => (
              <div
                key={`past-${day}`}
                className="aspect-square p-2 rounded-lg bg-surface-light/50 text-center"
              >
                <span className="text-sm text-text-muted/50">{day}</span>
              </div>
            ))}
            {/* Current and future days */}
            {calendarDays.map((day) => (
              <div
                key={day.date}
                className={`aspect-square p-2 rounded-lg text-center ${
                  day.posts > 0 ? "bg-primary/10 border border-primary/20" : "bg-surface-light"
                }`}
              >
                <span className={`text-sm ${day.date === 17 ? "text-primary font-bold" : "text-text-primary"}`}>
                  {day.date}
                </span>
                {day.posts > 0 && (
                  <div className="mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                  </div>
                )}
              </div>
            ))}
            {/* Remaining days */}
            {[23, 24, 25, 26, 27, 28, 29, 30, 31].map((day) => (
              <div
                key={day}
                className={`aspect-square p-2 rounded-lg text-center ${
                  day === 28 ? "bg-primary/10 border border-primary/20" : "bg-surface-light"
                }`}
              >
                <span className="text-sm text-text-primary">{day}</span>
                {day === 28 && (
                  <div className="mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Queue */}
        <div className="animate-item opacity-0 lg:col-span-4 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Publishing Queue</h3>
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {scheduledPosts.slice(0, 5).map((post) => (
              <div key={post.id} className="p-3 rounded-lg bg-surface-light border border-border">
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${platformColors[post.platform]}`}>
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">{post.title}</p>
                    <p className="text-xs text-text-muted">{post.platform}</p>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    post.status === "scheduled" ? "bg-success/10 text-success" : "bg-yellow-500/10 text-yellow-500"
                  }`}>
                    {post.status}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-border">
                  <div className="flex items-center gap-1 text-xs text-text-muted">
                    <Clock className="w-3 h-3" />
                    <span>{post.date} at {post.time}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1 rounded hover:bg-surface transition-colors">
                      <Edit className="w-3 h-3 text-text-muted" />
                    </button>
                    <button className="p-1 rounded hover:bg-surface transition-colors">
                      <Trash2 className="w-3 h-3 text-text-muted" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Schedule List */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-surface border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">All Scheduled Content</h3>
          <button className="px-3 py-1.5 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
            + Schedule Post
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Title</th>
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Platform</th>
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Author</th>
                <th className="text-left py-3 px-3 text-sm font-medium text-text-muted">Date & Time</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Status</th>
                <th className="text-center py-3 px-3 text-sm font-medium text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {scheduledPosts.map((post) => (
                <tr key={post.id} className="border-b border-border/50 hover:bg-surface-light transition-colors">
                  <td className="py-3 px-3">
                    <span className="text-sm font-medium text-text-primary">{post.title}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${platformColors[post.platform]}`}>
                      {post.platform}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-sm text-text-muted">{post.author}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1 text-sm text-text-muted">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                      <Clock className="w-4 h-4 ml-2" />
                      <span>{post.time}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      post.status === "scheduled" ? "bg-success/10 text-success" : "bg-yellow-500/10 text-yellow-500"
                    }`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <button className="p-1.5 rounded hover:bg-surface transition-colors">
                        <Play className="w-4 h-4 text-success" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-surface transition-colors">
                        <Edit className="w-4 h-4 text-text-muted" />
                      </button>
                      <button className="p-1.5 rounded hover:bg-surface transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-text-muted" />
                      </button>
                    </div>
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
