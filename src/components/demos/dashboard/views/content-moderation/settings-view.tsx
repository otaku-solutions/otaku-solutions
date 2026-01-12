"use client";

import { Bot, Filter, AlertTriangle, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ModerationSettingsView() {
  return (
    <div className="p-3 space-y-3">
      {/* Auto-moderation */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Bot className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Auto-moderation</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">AI Content Detection</p>
                <p className="text-xs text-text-muted">Automatically flag inappropriate content</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Spam Detection</p>
                <p className="text-xs text-text-muted">Auto-reject spam content</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary">AI Confidence Threshold</label>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="75"
                className="mt-2 w-full"
              />
              <div className="flex justify-between text-xs text-text-muted mt-1">
                <span>Low (more flags)</span>
                <span>75%</span>
                <span>High (fewer flags)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Keyword Filters */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Keyword Filters</h3>
          </div>

          <div>
            <label className="text-sm font-medium text-text-primary">Blocked Keywords</label>
            <textarea
              defaultValue="spam, scam, inappropriate"
              rows={3}
              className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary"
              placeholder="Enter keywords separated by commas"
            />
            <p className="mt-1 text-xs text-text-muted">Content containing these keywords will be automatically flagged.</p>
          </div>
        </div>
      </div>

      {/* Escalation Rules */}
      <div className="animate-item opacity-0">
        <div className="p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center gap-2 mb-4">
            <ArrowUp className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-semibold text-text-primary">Escalation Rules</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-border/50">
              <div>
                <p className="text-sm font-medium text-text-primary">Auto-escalate High Priority</p>
                <p className="text-xs text-text-muted">Send high priority items to senior moderators</p>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-amber-500 transition-colors">
                <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white transition-transform" />
              </button>
            </div>

            <div>
              <label className="text-sm font-medium text-text-primary">Escalation Timeout</label>
              <select className="mt-1 w-full p-2 rounded-lg bg-surface-light border border-border text-sm text-text-primary">
                <option>30 minutes</option>
                <option>1 hour</option>
                <option>2 hours</option>
                <option>4 hours</option>
              </select>
              <p className="mt-1 text-xs text-text-muted">Escalate if not reviewed within this time.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="animate-item opacity-0 flex justify-end">
        <Button className="bg-amber-500 hover:bg-amber-600 text-white">Save Settings</Button>
      </div>
    </div>
  );
}
