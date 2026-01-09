"use client";

import { FileText, Eye, Heart, Share2, Search, Filter, Plus, MoreHorizontal, Edit, ExternalLink } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Posts stats
const postsStats = [
  { title: "Total Posts", value: "47", change: 12.5, isPositive: true },
  { title: "Published", value: "38", change: 8.3, isPositive: true },
  { title: "Drafts", value: "6", change: 2, isPositive: true },
  { title: "Archived", value: "3", change: 0, isPositive: true },
];

// All posts
const allPosts = [
  { id: 1, title: "10 Tips for Remote Work", category: "Productivity", status: "published", author: "Sarah Chen", views: 2340, likes: 156, shares: 45, date: "Dec 15, 2024" },
  { id: 2, title: "AI in Business: 2024 Trends", category: "Technology", status: "published", author: "Mike Johnson", views: 1890, likes: 134, shares: 38, date: "Dec 14, 2024" },
  { id: 3, title: "The Future of Automation", category: "Technology", status: "published", author: "Sarah Chen", views: 3210, likes: 245, shares: 67, date: "Dec 13, 2024" },
  { id: 4, title: "Building Effective Teams", category: "Management", status: "draft", author: "Alex Kim", views: 0, likes: 0, shares: 0, date: "Draft" },
  { id: 5, title: "Customer Success Stories", category: "Case Studies", status: "published", author: "Emma Wilson", views: 1560, likes: 98, shares: 32, date: "Dec 11, 2024" },
  { id: 6, title: "Product Roadmap 2025", category: "Product", status: "draft", author: "Mike Johnson", views: 0, likes: 0, shares: 0, date: "Draft" },
  { id: 7, title: "Marketing Strategy Guide", category: "Marketing", status: "published", author: "Emma Wilson", views: 2890, likes: 178, shares: 56, date: "Dec 9, 2024" },
  { id: 8, title: "Developer Documentation", category: "Technical", status: "published", author: "Alex Kim", views: 4520, likes: 312, shares: 89, date: "Dec 8, 2024" },
];

// Categories
const categories = [
  { name: "All Posts", count: 47 },
  { name: "Technology", count: 15 },
  { name: "Productivity", count: 12 },
  { name: "Marketing", count: 8 },
  { name: "Case Studies", count: 7 },
  { name: "Product", count: 5 },
];

export function ContentHubPostsView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {postsStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={FileText}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : index === 1 ? "success" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Actions Bar */}
      <div className="animate-item opacity-0 flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search posts..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          New Post
        </button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Posts List */}
        <div className="animate-item opacity-0 lg:col-span-9 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">All Posts</h3>
            <select className="px-3 py-1.5 rounded-lg bg-surface-light border border-border text-sm text-text-muted">
              <option>Newest First</option>
              <option>Most Views</option>
              <option>Most Likes</option>
            </select>
          </div>
          <div className="space-y-3">
            {allPosts.map((post) => (
              <div key={post.id} className="flex items-center gap-4 p-4 rounded-lg bg-surface-light hover:bg-surface-light/80 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-text-primary truncate">{post.title}</h4>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      post.status === "published" ? "bg-success/10 text-success" :
                      post.status === "draft" ? "bg-yellow-500/10 text-yellow-500" :
                      "bg-gray-500/10 text-gray-500"
                    }`}>
                      {post.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-text-muted">
                    <span>{post.category}</span>
                    <span>|</span>
                    <span>{post.author}</span>
                    <span>|</span>
                    <span>{post.date}</span>
                  </div>
                </div>
                {post.status === "published" && (
                  <div className="hidden md:flex items-center gap-4 text-sm text-text-muted">
                    <div className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      <span>{post.views.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Share2 className="w-4 h-4" />
                      <span>{post.shares}</span>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded hover:bg-surface transition-colors">
                    <Edit className="w-4 h-4 text-text-muted" />
                  </button>
                  <button className="p-2 rounded hover:bg-surface transition-colors">
                    <ExternalLink className="w-4 h-4 text-text-muted" />
                  </button>
                  <button className="p-2 rounded hover:bg-surface transition-colors">
                    <MoreHorizontal className="w-4 h-4 text-text-muted" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Sidebar */}
        <div className="animate-item opacity-0 lg:col-span-3 space-y-4">
          <div className="p-4 rounded-xl bg-surface border border-border">
            <h3 className="font-semibold text-text-primary mb-4">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.name}
                  className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-surface-light transition-colors"
                >
                  <span className="text-sm text-text-primary">{category.name}</span>
                  <span className="text-xs text-text-muted bg-surface-light px-2 py-0.5 rounded">
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
            <h4 className="font-semibold text-text-primary mb-2">Writing Tips</h4>
            <p className="text-sm text-text-secondary mb-3">
              Use AI to generate content ideas and optimize for SEO.
            </p>
            <button className="w-full p-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary/90 transition-colors">
              Generate Ideas
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
