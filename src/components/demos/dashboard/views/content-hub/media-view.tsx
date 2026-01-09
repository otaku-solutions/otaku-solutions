"use client";

import { Image, Video, FileText, Music, Search, Filter, Upload, Grid, List, Trash2, Download, Eye } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Media stats
const mediaStats = [
  { title: "Total Files", value: "2,847", change: 15.2, isPositive: true },
  { title: "Images", value: "1,923", change: 8.4, isPositive: true },
  { title: "Videos", value: "456", change: 22.1, isPositive: true },
  { title: "Storage Used", value: "45.2 GB", change: 5.8, isPositive: false },
];

// Media items
const mediaItems = [
  { id: 1, name: "hero-banner.jpg", type: "image", size: "2.4 MB", dimensions: "1920x1080", uploaded: "2 hours ago", thumbnail: "bg-gradient-to-br from-primary to-accent" },
  { id: 2, name: "product-demo.mp4", type: "video", size: "45.2 MB", dimensions: "1080p", uploaded: "5 hours ago", thumbnail: "bg-gradient-to-br from-accent to-success" },
  { id: 3, name: "team-photo.png", type: "image", size: "1.8 MB", dimensions: "2400x1600", uploaded: "1 day ago", thumbnail: "bg-gradient-to-br from-success to-primary" },
  { id: 4, name: "podcast-ep12.mp3", type: "audio", size: "28.5 MB", dimensions: "42:15", uploaded: "2 days ago", thumbnail: "bg-gradient-to-br from-warning to-destructive" },
  { id: 5, name: "blog-cover.jpg", type: "image", size: "890 KB", dimensions: "1200x630", uploaded: "3 days ago", thumbnail: "bg-gradient-to-br from-primary to-accent" },
  { id: 6, name: "tutorial-video.mp4", type: "video", size: "128 MB", dimensions: "4K", uploaded: "4 days ago", thumbnail: "bg-gradient-to-br from-accent to-success" },
  { id: 7, name: "social-graphic.png", type: "image", size: "456 KB", dimensions: "1080x1080", uploaded: "5 days ago", thumbnail: "bg-gradient-to-br from-success to-primary" },
  { id: 8, name: "whitepaper.pdf", type: "document", size: "3.2 MB", dimensions: "24 pages", uploaded: "1 week ago", thumbnail: "bg-gradient-to-br from-primary to-accent" },
];

// Folder structure
const folders = [
  { id: 1, name: "Blog Images", count: 234, icon: Image },
  { id: 2, name: "Product Videos", count: 45, icon: Video },
  { id: 3, name: "Social Media", count: 567, icon: Image },
  { id: 4, name: "Documents", count: 89, icon: FileText },
  { id: 5, name: "Podcasts", count: 24, icon: Music },
];

export function ContentHubMediaView() {
  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mediaStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? FileText : index === 1 ? Image : index === 2 ? Video : Music}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="animate-item opacity-0 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1">
          <div className="flex-1 max-w-md flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
            <Search className="w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search media files..."
              className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg bg-surface border border-border">
            <button className="p-2 text-primary">
              <Grid className="w-4 h-4" />
            </button>
            <button className="p-2 text-text-muted hover:text-text-primary transition-colors">
              <List className="w-4 h-4" />
            </button>
          </div>
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary text-white text-sm hover:bg-primary/90 transition-colors">
            <Upload className="w-4 h-4" />
            Upload
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Folders Sidebar */}
        <div className="animate-item opacity-0 lg:col-span-3 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Folders</h3>
          <div className="space-y-2">
            {folders.map((folder) => (
              <button
                key={folder.id}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-surface-light transition-colors text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <folder.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{folder.name}</p>
                  <p className="text-xs text-text-muted">{folder.count} files</p>
                </div>
              </button>
            ))}
          </div>

          {/* Storage Usage */}
          <div className="mt-6 pt-4 border-t border-border">
            <h4 className="text-sm font-medium text-text-primary mb-3">Storage</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Used</span>
                <span className="text-text-primary">45.2 GB / 100 GB</span>
              </div>
              <div className="h-2 rounded-full bg-surface-light overflow-hidden">
                <div className="h-full w-[45%] rounded-full bg-primary" />
              </div>
            </div>
          </div>
        </div>

        {/* Media Grid */}
        <div className="animate-item opacity-0 lg:col-span-9 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-text-primary">All Media</h3>
            <span className="text-sm text-text-muted">{mediaItems.length} items</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {mediaItems.map((item) => (
              <div
                key={item.id}
                className="group rounded-lg border border-border overflow-hidden hover:border-primary/50 transition-all cursor-pointer"
              >
                {/* Thumbnail */}
                <div className={`aspect-video ${item.thumbnail} relative`}>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                    <button className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                      <Eye className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                      <Download className="w-4 h-4 text-white" />
                    </button>
                    <button className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors">
                      <Trash2 className="w-4 h-4 text-white" />
                    </button>
                  </div>
                  {/* Type indicator */}
                  <div className="absolute top-2 left-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      item.type === "image" ? "bg-primary/80 text-white" :
                      item.type === "video" ? "bg-accent/80 text-white" :
                      item.type === "audio" ? "bg-warning/80 text-white" :
                      "bg-success/80 text-white"
                    }`}>
                      {item.type}
                    </span>
                  </div>
                </div>
                {/* Info */}
                <div className="p-3 bg-surface-light">
                  <p className="text-sm font-medium text-text-primary truncate">{item.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-text-muted">{item.size}</span>
                    <span className="text-xs text-text-muted">{item.dimensions}</span>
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
