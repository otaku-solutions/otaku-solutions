// Content Moderation Dashboard Mock Data

export interface ModerationItem {
  id: string;
  type: "image" | "text" | "video";
  content: string;
  reason: string;
  reporter: string;
  status: "pending" | "approved" | "rejected" | "escalated";
  createdAt: string;
  priority: "high" | "medium" | "low";
}

export interface Report {
  id: string;
  contentId: string;
  reporterId: string;
  reporterName: string;
  reason: string;
  status: "open" | "resolved" | "dismissed";
  createdAt: string;
}

export interface Moderator {
  id: string;
  name: string;
  avatar: string;
  reviewed: number;
  approved: number;
  rejected: number;
  avgResponseTime: string;
}

export interface ModerationMetric {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
}

export interface ModerationVolumeData {
  [key: string]: string | number;
  day: string;
  flagged: number;
  resolved: number;
  escalated: number;
}

export interface ContentTypeData {
  type: string;
  count: number;
  percentage: number;
  color: string;
}

// Top metrics
export const moderationMetrics: ModerationMetric[] = [
  { title: "Pending Review", value: 47, change: -12.5, isPositive: true },
  { title: "Flagged Today", value: 23, change: 8.2, isPositive: false },
  { title: "Resolved", value: 312, change: 15.3, isPositive: true },
  { title: "Avg Response Time", value: "4.2 min", change: -18.4, isPositive: true },
];

// Queue of items pending review
export const moderationQueue: ModerationItem[] = [
  {
    id: "mod-001",
    type: "image",
    content: "User uploaded profile picture flagged by AI",
    reason: "Potential inappropriate content",
    reporter: "AI System",
    status: "pending",
    createdAt: "2 min ago",
    priority: "high",
  },
  {
    id: "mod-002",
    type: "text",
    content: "Comment on post #4521 contains flagged keywords",
    reason: "Hate speech detection",
    reporter: "AI System",
    status: "pending",
    createdAt: "5 min ago",
    priority: "high",
  },
  {
    id: "mod-003",
    type: "video",
    content: "Video upload in community feed",
    reason: "Copyright claim",
    reporter: "DMCA Bot",
    status: "pending",
    createdAt: "12 min ago",
    priority: "medium",
  },
  {
    id: "mod-004",
    type: "text",
    content: "Bio update for user @techuser123",
    reason: "Spam link detected",
    reporter: "AI System",
    status: "pending",
    createdAt: "18 min ago",
    priority: "low",
  },
  {
    id: "mod-005",
    type: "image",
    content: "Product listing image in marketplace",
    reason: "Prohibited item suspected",
    reporter: "User Report",
    status: "pending",
    createdAt: "25 min ago",
    priority: "medium",
  },
  {
    id: "mod-006",
    type: "text",
    content: "Forum thread discussing sensitive topic",
    reason: "Multiple user reports",
    reporter: "Community",
    status: "pending",
    createdAt: "32 min ago",
    priority: "high",
  },
  {
    id: "mod-007",
    type: "video",
    content: "Live stream recording from yesterday",
    reason: "Violence detection",
    reporter: "AI System",
    status: "pending",
    createdAt: "45 min ago",
    priority: "high",
  },
  {
    id: "mod-008",
    type: "image",
    content: "Group banner image update",
    reason: "Trademark violation",
    reporter: "Brand Protection",
    status: "pending",
    createdAt: "1 hour ago",
    priority: "medium",
  },
];

// Flagged content items
export const flaggedContent: ModerationItem[] = [
  {
    id: "flag-001",
    type: "image",
    content: "Profile picture with explicit content",
    reason: "Adult content",
    reporter: "AI System",
    status: "escalated",
    createdAt: "1 hour ago",
    priority: "high",
  },
  {
    id: "flag-002",
    type: "text",
    content: "Threatening message in DMs",
    reason: "Threats & violence",
    reporter: "User Report",
    status: "pending",
    createdAt: "2 hours ago",
    priority: "high",
  },
  {
    id: "flag-003",
    type: "video",
    content: "Copyrighted music in video",
    reason: "Copyright infringement",
    reporter: "Content ID",
    status: "pending",
    createdAt: "3 hours ago",
    priority: "medium",
  },
  {
    id: "flag-004",
    type: "text",
    content: "Phishing link in comment",
    reason: "Scam/Phishing",
    reporter: "Security Bot",
    status: "rejected",
    createdAt: "4 hours ago",
    priority: "high",
  },
  {
    id: "flag-005",
    type: "image",
    content: "Misleading product images",
    reason: "Fraud/Deception",
    reporter: "User Report",
    status: "pending",
    createdAt: "5 hours ago",
    priority: "medium",
  },
  {
    id: "flag-006",
    type: "text",
    content: "Discriminatory language in bio",
    reason: "Hate speech",
    reporter: "AI System",
    status: "escalated",
    createdAt: "6 hours ago",
    priority: "high",
  },
  {
    id: "flag-007",
    type: "video",
    content: "Dangerous challenge video",
    reason: "Harmful content",
    reporter: "Community",
    status: "pending",
    createdAt: "8 hours ago",
    priority: "high",
  },
  {
    id: "flag-008",
    type: "image",
    content: "Graphic violence in meme",
    reason: "Violence",
    reporter: "AI System",
    status: "rejected",
    createdAt: "10 hours ago",
    priority: "medium",
  },
  {
    id: "flag-009",
    type: "text",
    content: "Personal information shared",
    reason: "Doxxing",
    reporter: "User Report",
    status: "pending",
    createdAt: "12 hours ago",
    priority: "high",
  },
  {
    id: "flag-010",
    type: "video",
    content: "Unauthorized promotional content",
    reason: "Spam/Advertising",
    reporter: "AI System",
    status: "approved",
    createdAt: "1 day ago",
    priority: "low",
  },
];

// User reports
export const reports: Report[] = [
  {
    id: "rep-001",
    contentId: "post-8472",
    reporterId: "user-123",
    reporterName: "Alex Thompson",
    reason: "This post contains misleading information",
    status: "open",
    createdAt: "10 min ago",
  },
  {
    id: "rep-002",
    contentId: "comment-9283",
    reporterId: "user-456",
    reporterName: "Sarah Chen",
    reason: "Harassment and personal attacks",
    status: "open",
    createdAt: "25 min ago",
  },
  {
    id: "rep-003",
    contentId: "profile-7621",
    reporterId: "user-789",
    reporterName: "Mike Johnson",
    reason: "Impersonating another user",
    status: "open",
    createdAt: "1 hour ago",
  },
  {
    id: "rep-004",
    contentId: "video-3847",
    reporterId: "user-234",
    reporterName: "Emma Wilson",
    reason: "Copyright violation - using my content",
    status: "resolved",
    createdAt: "2 hours ago",
  },
  {
    id: "rep-005",
    contentId: "post-9182",
    reporterId: "user-567",
    reporterName: "David Kim",
    reason: "Selling prohibited items",
    status: "open",
    createdAt: "3 hours ago",
  },
  {
    id: "rep-006",
    contentId: "message-4829",
    reporterId: "user-890",
    reporterName: "Lisa Park",
    reason: "Unsolicited spam messages",
    status: "dismissed",
    createdAt: "4 hours ago",
  },
  {
    id: "rep-007",
    contentId: "group-2938",
    reporterId: "user-345",
    reporterName: "James Brown",
    reason: "Group promoting illegal activities",
    status: "open",
    createdAt: "5 hours ago",
  },
  {
    id: "rep-008",
    contentId: "post-7462",
    reporterId: "user-678",
    reporterName: "Rachel Green",
    reason: "Graphic content not marked as sensitive",
    status: "resolved",
    createdAt: "6 hours ago",
  },
  {
    id: "rep-009",
    contentId: "comment-5839",
    reporterId: "user-901",
    reporterName: "Chris Taylor",
    reason: "Discriminatory language",
    status: "open",
    createdAt: "8 hours ago",
  },
  {
    id: "rep-010",
    contentId: "profile-8273",
    reporterId: "user-012",
    reporterName: "Amy Rodriguez",
    reason: "Fake account - bot behavior",
    status: "open",
    createdAt: "12 hours ago",
  },
];

// Moderator team stats
export const moderators: Moderator[] = [
  {
    id: "mod-team-001",
    name: "Jordan Mitchell",
    avatar: "JM",
    reviewed: 156,
    approved: 89,
    rejected: 67,
    avgResponseTime: "2.8 min",
  },
  {
    id: "mod-team-002",
    name: "Casey Williams",
    avatar: "CW",
    reviewed: 142,
    approved: 95,
    rejected: 47,
    avgResponseTime: "3.2 min",
  },
  {
    id: "mod-team-003",
    name: "Riley Anderson",
    avatar: "RA",
    reviewed: 128,
    approved: 78,
    rejected: 50,
    avgResponseTime: "4.1 min",
  },
  {
    id: "mod-team-004",
    name: "Morgan Davis",
    avatar: "MD",
    reviewed: 98,
    approved: 62,
    rejected: 36,
    avgResponseTime: "3.8 min",
  },
  {
    id: "mod-team-005",
    name: "Taylor Brooks",
    avatar: "TB",
    reviewed: 87,
    approved: 54,
    rejected: 33,
    avgResponseTime: "5.2 min",
  },
];

// Volume data for area chart (7 days)
export const moderationVolumeData: ModerationVolumeData[] = [
  { day: "Mon", flagged: 45, resolved: 42, escalated: 8 },
  { day: "Tue", flagged: 52, resolved: 48, escalated: 12 },
  { day: "Wed", flagged: 38, resolved: 41, escalated: 6 },
  { day: "Thu", flagged: 61, resolved: 55, escalated: 15 },
  { day: "Fri", flagged: 48, resolved: 52, escalated: 9 },
  { day: "Sat", flagged: 35, resolved: 38, escalated: 5 },
  { day: "Sun", flagged: 23, resolved: 36, escalated: 4 },
];

// Content type distribution for donut chart
export const contentTypeDistribution: ContentTypeData[] = [
  { type: "Image", count: 156, percentage: 42, color: "hsl(var(--primary))" },
  { type: "Text", count: 134, percentage: 36, color: "hsl(var(--accent))" },
  { type: "Video", count: 56, percentage: 15, color: "hsl(var(--warning))" },
  { type: "Link", count: 26, percentage: 7, color: "hsl(var(--success))" },
];

// Priority badge colors
export const priorityColors: Record<ModerationItem["priority"], string> = {
  high: "bg-red-500/10 text-red-500 border-red-500/20",
  medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  low: "bg-green-500/10 text-green-500 border-green-500/20",
};

// Status badge colors
export const statusColors: Record<ModerationItem["status"], string> = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  approved: "bg-green-500/10 text-green-500 border-green-500/20",
  rejected: "bg-red-500/10 text-red-500 border-red-500/20",
  escalated: "bg-purple-500/10 text-purple-500 border-purple-500/20",
};

// Report status colors
export const reportStatusColors: Record<Report["status"], string> = {
  open: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  resolved: "bg-green-500/10 text-green-500 border-green-500/20",
  dismissed: "bg-gray-500/10 text-gray-500 border-gray-500/20",
};

// Content type icons mapping
export const contentTypeIcons: Record<ModerationItem["type"], string> = {
  image: "Image",
  text: "FileText",
  video: "Video",
};

// Chart configs
export const moderationVolumeChartConfig = {
  flagged: {
    label: "Flagged",
    color: "hsl(var(--warning))",
  },
  resolved: {
    label: "Resolved",
    color: "hsl(var(--success))",
  },
  escalated: {
    label: "Escalated",
    color: "hsl(var(--destructive))",
  },
};

export const contentTypeChartConfig = {
  count: {
    label: "Content",
  },
  image: {
    label: "Image",
    color: "hsl(var(--primary))",
  },
  text: {
    label: "Text",
    color: "hsl(var(--accent))",
  },
  video: {
    label: "Video",
    color: "hsl(var(--warning))",
  },
  link: {
    label: "Link",
    color: "hsl(var(--success))",
  },
};
