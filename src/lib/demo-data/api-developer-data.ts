// API Developer Admin Dashboard Mock Data

export interface ApiMetric {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
}

export interface Endpoint {
  id: string;
  path: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  calls: number;
  avgLatency: number;
  errorRate: number;
  status: "healthy" | "degraded" | "down";
}

export interface RequestLog {
  id: string;
  timestamp: string;
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  status: 200 | 400 | 401 | 500;
  duration: number;
  ip: string;
  userId: string;
}

export interface Consumer {
  id: string;
  name: string;
  apiKey: string;
  calls: number;
  lastRequest: string;
}

export interface ApiCallsData {
  hour: string;
  calls: number;
  errors: number;
  [key: string]: string | number;
}

export interface CallsByEndpoint {
  endpoint: string;
  calls: number;
  percentage: number;
  color: string;
}

export interface LatencyByEndpoint {
  endpoint: string;
  latency: number;
  [key: string]: string | number;
}

// Top metrics
export const apiMetrics: ApiMetric[] = [
  { title: "Total API Calls", value: "1.2M", change: 15.3, isPositive: true },
  { title: "Avg Latency", value: "45ms", change: -8.2, isPositive: true },
  { title: "Error Rate", value: "0.3%", change: -12.5, isPositive: true },
  { title: "Active Keys", value: "156", change: 5.8, isPositive: true },
];

// API Endpoints
export const endpoints: Endpoint[] = [
  { id: "1", path: "/api/v1/users", method: "GET", calls: 245680, avgLatency: 32, errorRate: 0.1, status: "healthy" },
  { id: "2", path: "/api/v1/users", method: "POST", calls: 45200, avgLatency: 68, errorRate: 0.4, status: "healthy" },
  { id: "3", path: "/api/v1/products", method: "GET", calls: 189400, avgLatency: 28, errorRate: 0.2, status: "healthy" },
  { id: "4", path: "/api/v1/products", method: "PUT", calls: 23100, avgLatency: 85, errorRate: 0.6, status: "degraded" },
  { id: "5", path: "/api/v1/orders", method: "GET", calls: 156700, avgLatency: 42, errorRate: 0.3, status: "healthy" },
  { id: "6", path: "/api/v1/orders", method: "POST", calls: 78900, avgLatency: 95, errorRate: 0.8, status: "healthy" },
  { id: "7", path: "/api/v1/auth/login", method: "POST", calls: 312400, avgLatency: 120, errorRate: 1.2, status: "degraded" },
  { id: "8", path: "/api/v1/auth/refresh", method: "POST", calls: 98700, avgLatency: 45, errorRate: 0.2, status: "healthy" },
  { id: "9", path: "/api/v1/analytics", method: "GET", calls: 67300, avgLatency: 156, errorRate: 0.5, status: "healthy" },
  { id: "10", path: "/api/v1/webhooks", method: "DELETE", calls: 12400, avgLatency: 38, errorRate: 2.1, status: "down" },
];

// Recent request logs
export const requestLogs: RequestLog[] = [
  { id: "1", timestamp: "2024-01-15T14:32:45Z", endpoint: "/api/v1/users", method: "GET", status: 200, duration: 28, ip: "192.168.1.45", userId: "usr_a1b2c3" },
  { id: "2", timestamp: "2024-01-15T14:32:44Z", endpoint: "/api/v1/orders", method: "POST", status: 200, duration: 89, ip: "10.0.0.123", userId: "usr_d4e5f6" },
  { id: "3", timestamp: "2024-01-15T14:32:43Z", endpoint: "/api/v1/auth/login", method: "POST", status: 401, duration: 45, ip: "203.45.67.89", userId: "usr_g7h8i9" },
  { id: "4", timestamp: "2024-01-15T14:32:42Z", endpoint: "/api/v1/products", method: "GET", status: 200, duration: 32, ip: "172.16.0.50", userId: "usr_j0k1l2" },
  { id: "5", timestamp: "2024-01-15T14:32:41Z", endpoint: "/api/v1/users", method: "PUT", status: 400, duration: 56, ip: "192.168.2.100", userId: "usr_m3n4o5" },
  { id: "6", timestamp: "2024-01-15T14:32:40Z", endpoint: "/api/v1/webhooks", method: "DELETE", status: 500, duration: 2340, ip: "10.10.10.10", userId: "usr_p6q7r8" },
  { id: "7", timestamp: "2024-01-15T14:32:39Z", endpoint: "/api/v1/orders", method: "GET", status: 200, duration: 41, ip: "192.168.1.78", userId: "usr_s9t0u1" },
  { id: "8", timestamp: "2024-01-15T14:32:38Z", endpoint: "/api/v1/analytics", method: "GET", status: 200, duration: 145, ip: "172.20.0.15", userId: "usr_v2w3x4" },
  { id: "9", timestamp: "2024-01-15T14:32:37Z", endpoint: "/api/v1/auth/refresh", method: "POST", status: 200, duration: 38, ip: "10.0.1.200", userId: "usr_y5z6a7" },
  { id: "10", timestamp: "2024-01-15T14:32:36Z", endpoint: "/api/v1/products", method: "POST", status: 200, duration: 72, ip: "192.168.3.25", userId: "usr_b8c9d0" },
  { id: "11", timestamp: "2024-01-15T14:32:35Z", endpoint: "/api/v1/users", method: "GET", status: 200, duration: 25, ip: "203.100.50.25", userId: "usr_e1f2g3" },
  { id: "12", timestamp: "2024-01-15T14:32:34Z", endpoint: "/api/v1/orders", method: "POST", status: 400, duration: 65, ip: "10.5.5.5", userId: "usr_h4i5j6" },
  { id: "13", timestamp: "2024-01-15T14:32:33Z", endpoint: "/api/v1/auth/login", method: "POST", status: 200, duration: 112, ip: "172.25.0.80", userId: "usr_k7l8m9" },
  { id: "14", timestamp: "2024-01-15T14:32:32Z", endpoint: "/api/v1/products", method: "GET", status: 200, duration: 29, ip: "192.168.4.150", userId: "usr_n0o1p2" },
  { id: "15", timestamp: "2024-01-15T14:32:31Z", endpoint: "/api/v1/analytics", method: "GET", status: 500, duration: 3200, ip: "10.100.0.1", userId: "usr_q3r4s5" },
];

// Top API consumers
export const topConsumers: Consumer[] = [
  { id: "1", name: "Acme Corp", apiKey: "ak_live_acme...x7y8", calls: 425600, lastRequest: "2 min ago" },
  { id: "2", name: "TechStart Inc", apiKey: "ak_live_tech...a1b2", calls: 312400, lastRequest: "5 min ago" },
  { id: "3", name: "GlobalTech", apiKey: "ak_live_glob...c3d4", calls: 198700, lastRequest: "1 min ago" },
  { id: "4", name: "Innovate Co", apiKey: "ak_live_inno...e5f6", calls: 145200, lastRequest: "12 min ago" },
  { id: "5", name: "Enterprise LLC", apiKey: "ak_live_ente...g7h8", calls: 98400, lastRequest: "8 min ago" },
];

// Hourly API calls data (last 24 hours)
export const apiCallsData: ApiCallsData[] = [
  { hour: "00:00", calls: 12500, errors: 38 },
  { hour: "01:00", calls: 8200, errors: 24 },
  { hour: "02:00", calls: 5400, errors: 16 },
  { hour: "03:00", calls: 4100, errors: 12 },
  { hour: "04:00", calls: 3800, errors: 11 },
  { hour: "05:00", calls: 5600, errors: 17 },
  { hour: "06:00", calls: 12300, errors: 37 },
  { hour: "07:00", calls: 28400, errors: 85 },
  { hour: "08:00", calls: 45600, errors: 137 },
  { hour: "09:00", calls: 62300, errors: 187 },
  { hour: "10:00", calls: 71200, errors: 214 },
  { hour: "11:00", calls: 68900, errors: 207 },
  { hour: "12:00", calls: 54200, errors: 163 },
  { hour: "13:00", calls: 67800, errors: 203 },
  { hour: "14:00", calls: 72400, errors: 217 },
  { hour: "15:00", calls: 69100, errors: 207 },
  { hour: "16:00", calls: 58700, errors: 176 },
  { hour: "17:00", calls: 48200, errors: 145 },
  { hour: "18:00", calls: 35600, errors: 107 },
  { hour: "19:00", calls: 28900, errors: 87 },
  { hour: "20:00", calls: 24100, errors: 72 },
  { hour: "21:00", calls: 21500, errors: 65 },
  { hour: "22:00", calls: 18200, errors: 55 },
  { hour: "23:00", calls: 15400, errors: 46 },
];

// Calls by endpoint (for donut chart)
export const callsByEndpoint: CallsByEndpoint[] = [
  { endpoint: "/auth/login", calls: 312400, percentage: 26, color: "hsl(var(--primary))" },
  { endpoint: "/users", calls: 290880, percentage: 24, color: "hsl(var(--accent))" },
  { endpoint: "/products", calls: 212500, percentage: 18, color: "hsl(var(--success))" },
  { endpoint: "/orders", calls: 235600, percentage: 20, color: "hsl(var(--warning))" },
  { endpoint: "/analytics", calls: 67300, percentage: 6, color: "hsl(var(--info))" },
  { endpoint: "Other", calls: 81320, percentage: 6, color: "hsl(var(--text-muted))" },
];

// Latency by endpoint (for bar chart)
export const latencyByEndpoint: LatencyByEndpoint[] = [
  { endpoint: "/analytics", latency: 156 },
  { endpoint: "/auth/login", latency: 120 },
  { endpoint: "/orders (POST)", latency: 95 },
  { endpoint: "/products (PUT)", latency: 85 },
  { endpoint: "/users (POST)", latency: 68 },
  { endpoint: "/auth/refresh", latency: 45 },
  { endpoint: "/orders (GET)", latency: 42 },
  { endpoint: "/users (GET)", latency: 32 },
];

// Chart configs
export const apiCallsChartConfig = {
  calls: {
    label: "API Calls",
    color: "hsl(var(--primary))",
  },
  errors: {
    label: "Errors",
    color: "hsl(var(--destructive))",
  },
};

export const callsByEndpointChartConfig = {
  calls: {
    label: "Calls",
  },
  authLogin: {
    label: "/auth/login",
    color: "hsl(var(--primary))",
  },
  users: {
    label: "/users",
    color: "hsl(var(--accent))",
  },
  products: {
    label: "/products",
    color: "hsl(var(--success))",
  },
  orders: {
    label: "/orders",
    color: "hsl(var(--warning))",
  },
  analytics: {
    label: "/analytics",
    color: "hsl(var(--info))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--text-muted))",
  },
};

export const latencyChartConfig = {
  latency: {
    label: "Latency (ms)",
    color: "hsl(var(--warning))",
  },
};

// Status badge colors
export const endpointStatusColors: Record<Endpoint["status"], string> = {
  healthy: "bg-green-500/10 text-green-500 border-green-500/20",
  degraded: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  down: "bg-red-500/10 text-red-500 border-red-500/20",
};

// HTTP status colors
export const httpStatusColors: Record<RequestLog["status"], string> = {
  200: "bg-green-500/10 text-green-500 border-green-500/20",
  400: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  401: "bg-orange-500/10 text-orange-500 border-orange-500/20",
  500: "bg-red-500/10 text-red-500 border-red-500/20",
};

// Method colors
export const methodColors: Record<Endpoint["method"], string> = {
  GET: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  POST: "bg-green-500/10 text-green-500 border-green-500/20",
  PUT: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  DELETE: "bg-red-500/10 text-red-500 border-red-500/20",
};
