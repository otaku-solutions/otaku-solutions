// Sales Dashboard Mock Data

export interface SalesMetric {
  title: string;
  value: string | number;
  change: number;
  isPositive: boolean;
  prefix?: string;
}

export interface RevenueData {
  date: string;
  desktop: number;
  mobile: number;
  [key: string]: string | number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  sales: number;
  revenue: number;
  stock: number;
  image?: string;
}

export interface OrderStatus {
  status: string;
  count: number;
  percentage: number;
  color: string;
}

export interface Order {
  id: string;
  orderId: string;
  customer: string;
  email: string;
  items: number;
  amount: number;
  method: "card" | "paypal" | "bank" | "crypto";
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  date: string;
}

// Revenue chart data
export const revenueData: RevenueData[] = [
  { date: "Jan", desktop: 4200, mobile: 2400 },
  { date: "Feb", desktop: 4800, mobile: 2800 },
  { date: "Mar", desktop: 5100, mobile: 3200 },
  { date: "Apr", desktop: 4600, mobile: 2900 },
  { date: "May", desktop: 5800, mobile: 3600 },
  { date: "Jun", desktop: 6200, mobile: 4100 },
  { date: "Jul", desktop: 5900, mobile: 3800 },
];

export const revenueTotals = {
  desktop: 37400,
  mobile: 22800,
  total: 60200,
};

// Top metrics
export const salesMetrics: SalesMetric[] = [
  { title: "Total Balance", value: "$124,500", change: 12.5, isPositive: true },
  { title: "Total Income", value: "$89,200", change: 8.3, isPositive: true },
  { title: "Total Expense", value: "$32,800", change: 4.2, isPositive: false },
  { title: "Tax Paid", value: "$8,450", change: 2.1, isPositive: false },
];

// Best selling products
export const products: Product[] = [
  {
    id: "1",
    name: "Premium Headphones",
    category: "Electronics",
    sales: 1234,
    revenue: 98720,
    stock: 45,
  },
  {
    id: "2",
    name: "Wireless Mouse",
    category: "Electronics",
    sales: 987,
    revenue: 29610,
    stock: 120,
  },
  {
    id: "3",
    name: "Mechanical Keyboard",
    category: "Electronics",
    sales: 856,
    revenue: 68480,
    stock: 38,
  },
  {
    id: "4",
    name: "USB-C Hub",
    category: "Accessories",
    sales: 743,
    revenue: 29720,
    stock: 200,
  },
  {
    id: "5",
    name: "Laptop Stand",
    category: "Accessories",
    sales: 621,
    revenue: 24840,
    stock: 85,
  },
];

// Order status summary
export const orderStatusData: OrderStatus[] = [
  { status: "New Orders", count: 156, percentage: 35, color: "hsl(var(--primary))" },
  { status: "In Progress", count: 98, percentage: 22, color: "hsl(var(--warning))" },
  { status: "Completed", count: 167, percentage: 38, color: "hsl(var(--success))" },
  { status: "Returned", count: 23, percentage: 5, color: "hsl(var(--destructive))" },
];

// Orders table data
export const orders: Order[] = [
  {
    id: "1",
    orderId: "#ORD-7821",
    customer: "Alice Johnson",
    email: "alice@email.com",
    items: 3,
    amount: 245.99,
    method: "card",
    status: "delivered",
    date: "2024-01-15",
  },
  {
    id: "2",
    orderId: "#ORD-7820",
    customer: "Bob Smith",
    email: "bob@email.com",
    items: 1,
    amount: 89.00,
    method: "paypal",
    status: "shipped",
    date: "2024-01-15",
  },
  {
    id: "3",
    orderId: "#ORD-7819",
    customer: "Carol Davis",
    email: "carol@email.com",
    items: 5,
    amount: 432.50,
    method: "card",
    status: "processing",
    date: "2024-01-14",
  },
  {
    id: "4",
    orderId: "#ORD-7818",
    customer: "David Lee",
    email: "david@email.com",
    items: 2,
    amount: 156.00,
    method: "bank",
    status: "pending",
    date: "2024-01-14",
  },
  {
    id: "5",
    orderId: "#ORD-7817",
    customer: "Eva Martinez",
    email: "eva@email.com",
    items: 4,
    amount: 378.25,
    method: "card",
    status: "delivered",
    date: "2024-01-13",
  },
  {
    id: "6",
    orderId: "#ORD-7816",
    customer: "Frank Brown",
    email: "frank@email.com",
    items: 1,
    amount: 45.00,
    method: "crypto",
    status: "cancelled",
    date: "2024-01-13",
  },
];

// Chart configs
export const revenueChartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--primary))",
  },
  mobile: {
    label: "Mobile",
    color: "hsl(var(--accent))",
  },
};

// Status badge colors
export const orderStatusColors: Record<Order["status"], string> = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  processing: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  shipped: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  delivered: "bg-green-500/10 text-green-500 border-green-500/20",
  cancelled: "bg-red-500/10 text-red-500 border-red-500/20",
};

// Payment method labels
export const paymentMethods: Record<Order["method"], string> = {
  card: "Credit Card",
  paypal: "PayPal",
  bank: "Bank Transfer",
  crypto: "Crypto",
};
