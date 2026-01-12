// User Management Admin Dashboard Mock Data

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive" | "pending";
  lastLogin: string;
  avatar: string;
  createdAt: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  userCount: number;
  permissions: string[];
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  timestamp: string;
  ip: string;
}

export interface UserMetric {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
}

export interface UserGrowthData {
  [key: string]: string | number;
  month: string;
  users: number;
  active: number;
}

export interface RoleDistribution {
  role: string;
  count: number;
  color: string;
}

// User metrics
export const userMetrics: UserMetric[] = [
  { title: "Total Users", value: "1,247", change: 12.5, isPositive: true },
  { title: "Active Users", value: "1,089", change: 8.3, isPositive: true },
  { title: "Pending Invites", value: "23", change: -15.2, isPositive: true },
  { title: "Disabled", value: "135", change: 2.1, isPositive: false },
];

// Users
export const users: User[] = [
  {
    id: "1",
    name: "Alexandra Chen",
    email: "alex.chen@company.com",
    role: "Admin",
    status: "active",
    lastLogin: "2 minutes ago",
    avatar: "AC",
    createdAt: "Jan 15, 2024",
  },
  {
    id: "2",
    name: "Marcus Johnson",
    email: "m.johnson@company.com",
    role: "Manager",
    status: "active",
    lastLogin: "1 hour ago",
    avatar: "MJ",
    createdAt: "Feb 3, 2024",
  },
  {
    id: "3",
    name: "Priya Patel",
    email: "priya.p@company.com",
    role: "Editor",
    status: "active",
    lastLogin: "3 hours ago",
    avatar: "PP",
    createdAt: "Mar 12, 2024",
  },
  {
    id: "4",
    name: "James Wilson",
    email: "jwilson@company.com",
    role: "Viewer",
    status: "pending",
    lastLogin: "Never",
    avatar: "JW",
    createdAt: "Jan 7, 2025",
  },
  {
    id: "5",
    name: "Sofia Rodriguez",
    email: "s.rodriguez@company.com",
    role: "Manager",
    status: "active",
    lastLogin: "Yesterday",
    avatar: "SR",
    createdAt: "Nov 28, 2024",
  },
  {
    id: "6",
    name: "David Kim",
    email: "dkim@company.com",
    role: "Editor",
    status: "inactive",
    lastLogin: "2 weeks ago",
    avatar: "DK",
    createdAt: "Aug 5, 2024",
  },
  {
    id: "7",
    name: "Emma Thompson",
    email: "emma.t@company.com",
    role: "Admin",
    status: "active",
    lastLogin: "30 minutes ago",
    avatar: "ET",
    createdAt: "Apr 22, 2024",
  },
  {
    id: "8",
    name: "Ryan O'Brien",
    email: "robrien@company.com",
    role: "Guest",
    status: "pending",
    lastLogin: "Never",
    avatar: "RO",
    createdAt: "Jan 6, 2025",
  },
  {
    id: "9",
    name: "Aisha Mohammed",
    email: "aisha.m@company.com",
    role: "Viewer",
    status: "active",
    lastLogin: "5 hours ago",
    avatar: "AM",
    createdAt: "Sep 14, 2024",
  },
  {
    id: "10",
    name: "Lucas Martinez",
    email: "l.martinez@company.com",
    role: "Editor",
    status: "inactive",
    lastLogin: "1 month ago",
    avatar: "LM",
    createdAt: "Jun 30, 2024",
  },
];

// Roles
export const roles: Role[] = [
  {
    id: "1",
    name: "Admin",
    description: "Full system access with all permissions",
    userCount: 5,
    permissions: ["users.create", "users.edit", "users.delete", "roles.manage", "settings.edit", "logs.view", "billing.manage"],
  },
  {
    id: "2",
    name: "Manager",
    description: "Team management and content oversight",
    userCount: 18,
    permissions: ["users.view", "users.edit", "content.manage", "reports.view", "logs.view"],
  },
  {
    id: "3",
    name: "Editor",
    description: "Content creation and editing capabilities",
    userCount: 156,
    permissions: ["content.create", "content.edit", "content.delete", "media.upload"],
  },
  {
    id: "4",
    name: "Viewer",
    description: "Read-only access to content and reports",
    userCount: 892,
    permissions: ["content.view", "reports.view"],
  },
  {
    id: "5",
    name: "Guest",
    description: "Limited temporary access",
    userCount: 176,
    permissions: ["content.view"],
  },
];

// Activity logs
export const activityLogs: ActivityLog[] = [
  {
    id: "1",
    userId: "1",
    userName: "Alexandra Chen",
    action: "Updated role permissions",
    target: "Editor role",
    timestamp: "2 minutes ago",
    ip: "192.168.1.45",
  },
  {
    id: "2",
    userId: "7",
    userName: "Emma Thompson",
    action: "Created new user",
    target: "Ryan O'Brien",
    timestamp: "15 minutes ago",
    ip: "192.168.1.102",
  },
  {
    id: "3",
    userId: "2",
    userName: "Marcus Johnson",
    action: "Disabled account",
    target: "Lucas Martinez",
    timestamp: "1 hour ago",
    ip: "192.168.1.78",
  },
  {
    id: "4",
    userId: "1",
    userName: "Alexandra Chen",
    action: "Reset password",
    target: "David Kim",
    timestamp: "2 hours ago",
    ip: "192.168.1.45",
  },
  {
    id: "5",
    userId: "5",
    userName: "Sofia Rodriguez",
    action: "Updated user profile",
    target: "Priya Patel",
    timestamp: "3 hours ago",
    ip: "192.168.1.156",
  },
  {
    id: "6",
    userId: "7",
    userName: "Emma Thompson",
    action: "Sent invite",
    target: "james.wilson@company.com",
    timestamp: "5 hours ago",
    ip: "192.168.1.102",
  },
  {
    id: "7",
    userId: "1",
    userName: "Alexandra Chen",
    action: "Modified settings",
    target: "Password policy",
    timestamp: "Yesterday",
    ip: "192.168.1.45",
  },
  {
    id: "8",
    userId: "2",
    userName: "Marcus Johnson",
    action: "Exported user list",
    target: "All users CSV",
    timestamp: "Yesterday",
    ip: "192.168.1.78",
  },
  {
    id: "9",
    userId: "5",
    userName: "Sofia Rodriguez",
    action: "Changed role",
    target: "Aisha Mohammed",
    timestamp: "2 days ago",
    ip: "192.168.1.156",
  },
  {
    id: "10",
    userId: "7",
    userName: "Emma Thompson",
    action: "Bulk imported users",
    target: "45 users from CSV",
    timestamp: "3 days ago",
    ip: "192.168.1.102",
  },
];

// User growth data for AreaChart (6 months)
export const userGrowthData: UserGrowthData[] = [
  { month: "Aug", users: 856, active: 720 },
  { month: "Sep", users: 924, active: 798 },
  { month: "Oct", users: 1012, active: 875 },
  { month: "Nov", users: 1098, active: 942 },
  { month: "Dec", users: 1178, active: 1015 },
  { month: "Jan", users: 1247, active: 1089 },
];

// Role distribution for DonutChart
export const roleDistribution: RoleDistribution[] = [
  { role: "Viewer", count: 892, color: "hsl(var(--primary))" },
  { role: "Guest", count: 176, color: "hsl(var(--accent))" },
  { role: "Editor", count: 156, color: "hsl(var(--success))" },
  { role: "Manager", count: 18, color: "hsl(var(--warning))" },
  { role: "Admin", count: 5, color: "hsl(var(--info))" },
];

// Chart configs
export const userGrowthChartConfig = {
  users: {
    label: "Total Users",
    color: "hsl(var(--primary))",
  },
  active: {
    label: "Active Users",
    color: "hsl(var(--accent))",
  },
};

export const roleDistributionChartConfig = {
  count: {
    label: "Users",
  },
  viewer: {
    label: "Viewer",
    color: "hsl(var(--primary))",
  },
  guest: {
    label: "Guest",
    color: "hsl(var(--accent))",
  },
  editor: {
    label: "Editor",
    color: "hsl(var(--success))",
  },
  manager: {
    label: "Manager",
    color: "hsl(var(--warning))",
  },
  admin: {
    label: "Admin",
    color: "hsl(var(--info))",
  },
};

// Status badge colors
export const statusColors: Record<User["status"], string> = {
  active: "bg-green-500/10 text-green-500 border-green-500/20",
  inactive: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
};

// Role badge colors
export const roleColors: Record<string, string> = {
  Admin: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  Manager: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  Editor: "bg-cyan-500/10 text-cyan-500 border-cyan-500/20",
  Viewer: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  Guest: "bg-orange-500/10 text-orange-500 border-orange-500/20",
};
