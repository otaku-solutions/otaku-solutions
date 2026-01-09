// Website Analytics Dashboard Mock Data

export interface AnalyticsMetric {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
}

export interface EarningsData {
  month: string;
  earnings: number;
  profit: number;
  expense: number;
  [key: string]: string | number;
}

export interface TrafficSource {
  source: string;
  visitors: number;
  percentage: number;
  color: string;
}

export interface CountrySale {
  country: string;
  flag: string;
  sales: number;
  trend: number;
  revenue: string;
}

export interface DailySale {
  day: string;
  sales: number;
  [key: string]: string | number;
}

// Top metrics
export const analyticsMetrics: AnalyticsMetric[] = [
  { title: "Daily Active Users", value: "24.5K", change: 12.5, isPositive: true },
  { title: "Sessions", value: "156K", change: 8.2, isPositive: true },
  { title: "Avg. Duration", value: "4m 32s", change: -3.1, isPositive: false },
  { title: "Conversion Rate", value: "3.24%", change: 0.8, isPositive: true },
];

// Bar chart data for earnings
export const earningsData: EarningsData[] = [
  { month: "Jan", earnings: 4500, profit: 2800, expense: 1700 },
  { month: "Feb", earnings: 5200, profit: 3100, expense: 2100 },
  { month: "Mar", earnings: 4800, profit: 2900, expense: 1900 },
  { month: "Apr", earnings: 6100, profit: 3800, expense: 2300 },
  { month: "May", earnings: 5800, profit: 3500, expense: 2300 },
  { month: "Jun", earnings: 7200, profit: 4500, expense: 2700 },
  { month: "Jul", earnings: 6800, profit: 4200, expense: 2600 },
];

export const earningsTotals = {
  earnings: 40400,
  profit: 24800,
  expense: 15600,
  completion: 88,
};

// Traffic sources donut chart
export const trafficSources: TrafficSource[] = [
  { source: "Organic Search", visitors: 45200, percentage: 42, color: "hsl(var(--primary))" },
  { source: "Direct", visitors: 28100, percentage: 26, color: "hsl(var(--accent))" },
  { source: "Referral", visitors: 18700, percentage: 17, color: "hsl(var(--success))" },
  { source: "Social", visitors: 10800, percentage: 10, color: "hsl(var(--warning))" },
  { source: "Email", visitors: 5400, percentage: 5, color: "hsl(var(--info))" },
];

// Sales by country
export const countrySales: CountrySale[] = [
  { country: "United States", flag: "🇺🇸", sales: 18420, trend: 12.5, revenue: "$245.8K" },
  { country: "United Kingdom", flag: "🇬🇧", sales: 12300, trend: 8.3, revenue: "$164.2K" },
  { country: "Germany", flag: "🇩🇪", sales: 9800, trend: 15.2, revenue: "$130.8K" },
  { country: "France", flag: "🇫🇷", sales: 7600, trend: -2.4, revenue: "$101.4K" },
  { country: "Canada", flag: "🇨🇦", sales: 6200, trend: 6.8, revenue: "$82.7K" },
  { country: "Australia", flag: "🇦🇺", sales: 5100, trend: 9.1, revenue: "$68.0K" },
];

// Daily sales mini chart
export const dailySales: DailySale[] = [
  { day: "Mon", sales: 1200 },
  { day: "Tue", sales: 1450 },
  { day: "Wed", sales: 1380 },
  { day: "Thu", sales: 1620 },
  { day: "Fri", sales: 1890 },
  { day: "Sat", sales: 2100 },
  { day: "Sun", sales: 1750 },
];

// Chart config for shadcn charts
export const earningsChartConfig = {
  earnings: {
    label: "Earnings",
    color: "hsl(var(--primary))",
  },
  profit: {
    label: "Profit",
    color: "hsl(var(--success))",
  },
  expense: {
    label: "Expense",
    color: "hsl(var(--destructive))",
  },
};

export const trafficChartConfig = {
  visitors: {
    label: "Visitors",
  },
  organic: {
    label: "Organic Search",
    color: "hsl(var(--primary))",
  },
  direct: {
    label: "Direct",
    color: "hsl(var(--accent))",
  },
  referral: {
    label: "Referral",
    color: "hsl(var(--success))",
  },
  social: {
    label: "Social",
    color: "hsl(var(--warning))",
  },
  email: {
    label: "Email",
    color: "hsl(var(--info))",
  },
};
