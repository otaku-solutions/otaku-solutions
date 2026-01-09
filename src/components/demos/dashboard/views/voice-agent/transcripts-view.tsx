"use client";

import { useMemo } from "react";
import { MessageSquare, Search, Filter, Download, Play, Clock, User, Bot, ChevronRight } from "lucide-react";
import { StatCard } from "../../shared/stat-card";

// Transcript stats
const transcriptStats = [
  { title: "Total Transcripts", value: "1,423", change: 8.5, isPositive: true },
  { title: "Avg. Duration", value: "4:32", change: 12.3, isPositive: true },
  { title: "Analyzed", value: "1,398", change: 5.2, isPositive: true },
  { title: "Pending Review", value: "25", change: -18.4, isPositive: true },
];

// Sample transcripts
const transcripts = [
  {
    id: 1,
    caller: "+1 (555) 123-4567",
    agent: "AI Agent #1",
    duration: "4:23",
    date: "Today, 2:34 PM",
    sentiment: "positive",
    summary: "Customer inquired about pricing plans. Appointment scheduled for product demo.",
    keywords: ["pricing", "demo", "appointment"],
  },
  {
    id: 2,
    caller: "+1 (555) 234-5678",
    agent: "AI Agent #2",
    duration: "6:45",
    date: "Today, 1:22 PM",
    sentiment: "neutral",
    summary: "Technical support call regarding account access. Issue resolved after verification.",
    keywords: ["support", "account", "access"],
  },
  {
    id: 3,
    caller: "+1 (555) 345-6789",
    agent: "AI Agent #1",
    duration: "3:12",
    date: "Today, 11:45 AM",
    sentiment: "positive",
    summary: "Follow-up call for lead qualification. Customer expressed high interest.",
    keywords: ["lead", "follow-up", "interest"],
  },
  {
    id: 4,
    caller: "+1 (555) 456-7890",
    agent: "AI Agent #3",
    duration: "8:56",
    date: "Today, 10:18 AM",
    sentiment: "negative",
    summary: "Complaint about service delay. Escalated to human agent for resolution.",
    keywords: ["complaint", "delay", "escalation"],
  },
  {
    id: 5,
    caller: "+1 (555) 567-8901",
    agent: "AI Agent #2",
    duration: "5:32",
    date: "Yesterday, 4:55 PM",
    sentiment: "positive",
    summary: "New customer onboarding. Successfully completed account setup.",
    keywords: ["onboarding", "setup", "new customer"],
  },
];

// Sample conversation for selected transcript
const sampleConversation = [
  { speaker: "agent", text: "Thank you for calling Otaku Solutions. My name is Alex, your AI assistant. How can I help you today?" },
  { speaker: "caller", text: "Hi, I&apos;m interested in learning more about your pricing plans for the voice agent service." },
  { speaker: "agent", text: "I&apos;d be happy to help you with that! We offer three main tiers: Starter at $99/month, Professional at $299/month, and Enterprise with custom pricing. Each tier includes different features and call volumes." },
  { speaker: "caller", text: "What's included in the Professional plan?" },
  { speaker: "agent", text: "The Professional plan includes up to 5,000 minutes per month, advanced analytics, sentiment analysis, CRM integration, and priority support. Would you like me to schedule a demo to show you these features in action?" },
  { speaker: "caller", text: "Yes, that would be great. I&apos;m available Thursday afternoon." },
  { speaker: "agent", text: "Perfect! I&apos;ve scheduled a product demo for Thursday at 2:00 PM. You&apos;ll receive a calendar invite shortly. Is there anything else I can help you with today?" },
];

export function VoiceAgentTranscriptsView() {
  // Generate waveform heights once
  const waveformHeights = useMemo(() =>
    Array.from({ length: 50 }, () => Math.random() * 100),
    []
  );

  return (
    <div className="p-4 space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {transcriptStats.map((stat, index) => (
          <div key={stat.title} className="animate-item opacity-0">
            <StatCard
              title={stat.title}
              value={stat.value}
              icon={index === 0 ? MessageSquare : index === 1 ? Clock : index === 2 ? Bot : User}
              trend={{
                value: stat.change,
                isPositive: stat.isPositive,
              }}
              variant={index === 0 ? "primary" : "default"}
            />
          </div>
        ))}
      </div>

      {/* Search and Filter */}
      <div className="animate-item opacity-0 flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border">
          <Search className="w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search transcripts by keyword, caller, or agent..."
            className="flex-1 bg-transparent text-sm text-text-primary placeholder:text-text-muted outline-none"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-border text-sm text-text-muted hover:text-text-primary transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      {/* Transcripts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Transcripts List */}
        <div className="animate-item opacity-0 lg:col-span-5 p-4 rounded-xl bg-surface border border-border">
          <h3 className="font-semibold text-text-primary mb-4">Recent Transcripts</h3>
          <div className="space-y-3">
            {transcripts.map((transcript) => (
              <div
                key={transcript.id}
                className="p-3 rounded-lg bg-surface-light border border-border hover:border-primary/50 cursor-pointer transition-all group"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-text-primary text-sm">{transcript.caller}</p>
                    <p className="text-xs text-text-muted">{transcript.agent} &bull; {transcript.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      transcript.sentiment === "positive" ? "bg-success/10 text-success" :
                      transcript.sentiment === "negative" ? "bg-destructive/10 text-destructive" :
                      "bg-yellow-500/10 text-yellow-500"
                    }`}>
                      {transcript.sentiment}
                    </span>
                    <ChevronRight className="w-4 h-4 text-text-muted group-hover:text-primary transition-colors" />
                  </div>
                </div>
                <p className="text-sm text-text-secondary line-clamp-2 mb-2">{transcript.summary}</p>
                <div className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-text-muted" />
                  <span className="text-xs text-text-muted font-mono">{transcript.duration}</span>
                  <div className="flex gap-1 ml-2">
                    {transcript.keywords.map((keyword) => (
                      <span key={keyword} className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-xs">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transcript Detail */}
        <div className="animate-item opacity-0 lg:col-span-7 p-4 rounded-xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-text-primary">Call Transcript</h3>
              <p className="text-sm text-text-muted">+1 (555) 123-4567 &bull; Today, 2:34 PM</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
                <Play className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg bg-surface-light border border-border text-text-muted hover:text-text-primary transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Audio Waveform Placeholder */}
          <div className="mb-4 p-3 rounded-lg bg-surface-light border border-border">
            <div className="flex items-center gap-3">
              <button className="p-1.5 rounded-full bg-primary text-white">
                <Play className="w-3 h-3" />
              </button>
              <div className="flex-1 h-8 flex items-center gap-0.5">
                {waveformHeights.map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-primary/30 rounded-full"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <span className="text-xs text-text-muted font-mono">4:23</span>
            </div>
          </div>

          {/* Conversation */}
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {sampleConversation.map((message, index) => (
              <div
                key={index}
                className={`flex gap-3 ${message.speaker === "agent" ? "" : "flex-row-reverse"}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  message.speaker === "agent" ? "bg-primary/10" : "bg-accent/10"
                }`}>
                  {message.speaker === "agent" ? (
                    <Bot className="w-4 h-4 text-primary" />
                  ) : (
                    <User className="w-4 h-4 text-accent" />
                  )}
                </div>
                <div className={`flex-1 p-3 rounded-lg ${
                  message.speaker === "agent" ? "bg-surface-light" : "bg-primary/5"
                }`}>
                  <p className="text-sm text-text-primary">{message.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
