// ─── Types ────────────────────────────────────────────────────────────────────

export type SubscriptionStatus = "Active" | "Past Due" | "Canceled";
export type PlanVisibility = "Public" | "Hidden";
export type RefundStatus = "Pending" | "Processed" | "Rejected";
export type LogLevel = "200 OK" | "500 ERR";

export interface Subscriber {
  id: string;
  name: string;
  email: string;
  plan: string;
  planType: "Annual" | "Monthly";
  status: SubscriptionStatus;
  amount: string;
  renewalDate: string | null;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  icon: string;
  price: string;
  billingCycle: "Yearly" | "Monthly" | "One-time";
  visibility: PlanVisibility;
  activeSubscribers: number;
  subscriberUnit: "users" | "teams";
}

export interface FailedPayment {
  id: string;
  name: string;
  email: string;
  errorType: string;
  errorColor: string;
  attemptDate: string;
  amount: string;
  attempts: string;
  action: "retry" | "contact";
}

export interface RefundRequest {
  id: string;
  name: string;
  email: string;
  originalAmount: string;
  reason: string;
  requestDate: string;
  status: RefundStatus;
}

export interface WebhookLog {
  time: string;
  level: LogLevel;
  event: string;
  id: string;
  note?: string;
}

// ─── Revenue Overview ─────────────────────────────────────────────────────────

export const REVENUE_STATS = [
  { label: "Total MRR", value: "$42,500", change: "+12.5%", positive: true },
  { label: "Active Subscribers", value: "1,240", change: "+5.2%", positive: true },
  { label: "Annual Run Rate", value: "$510K", change: "+8.1%", positive: true },
  { label: "Avg. Revenue Per User", value: "$34.20", change: "+2.4%", positive: true },
];

// Revenue Trends data (Jan–Dec)
export const ANNUAL_TREND = [
  { label: "JAN", value: 8 },
  { label: "FEB", value: 12 },
  { label: "MAR", value: 16 },
  { label: "APR", value: 20 },
  { label: "MAY", value: 24 },
  { label: "JUN", value: 28 },
  { label: "JUL", value: 33 },
  { label: "AUG", value: 38 },
  { label: "SEP", value: 42 },
  { label: "OCT", value: 46 },
  { label: "NOV", value: 50 },
  { label: "DEC", value: 56 },
];

export const MONTHLY_TREND = [
  { label: "JAN", value: 4 },
  { label: "FEB", value: 7 },
  { label: "MAR", value: 9 },
  { label: "APR", value: 12 },
  { label: "MAY", value: 14 },
  { label: "JUN", value: 16 },
  { label: "JUL", value: 19 },
  { label: "AUG", value: 23 },
  { label: "SEP", value: 26 },
  { label: "OCT", value: 29 },
  { label: "NOV", value: 33 },
  { label: "DEC", value: 37 },
];

export const MONTHLY_BREAKDOWN = [
  { month: "December 2023", newSubs: "+142", renewals: "1,098", cancellations: "-12", netRevenue: "$42,500.00" },
  { month: "November 2023", newSubs: "+128", renewals: "1,050", cancellations: "-15", netRevenue: "$39,200.00" },
  { month: "October 2023", newSubs: "+115", renewals: "1,010", cancellations: "-8", netRevenue: "$37,450.00" },
  { month: "September 2023", newSubs: "+102", renewals: "980", cancellations: "-22", netRevenue: "$35,120.00" },
];

// ─── Subscription List ────────────────────────────────────────────────────────

export const SUBSCRIBERS: Subscriber[] = [
  { id: "1", name: "Sarah Jenkins", email: "sarah.j@example.com", plan: "Annual", planType: "Annual", status: "Active", amount: "$199.00", renewalDate: "Dec 12, 2024" },
  { id: "2", name: "Marcus Thorne", email: "m.thorne@hospital.edu", plan: "Monthly", planType: "Monthly", status: "Past Due", amount: "$19.00", renewalDate: "Nov 01, 2023" },
  { id: "3", name: "Elena Rodriguez", email: "elena.rod@example.com", plan: "Annual", planType: "Annual", status: "Canceled", amount: "$199.00", renewalDate: null },
  { id: "4", name: "David Kim", email: "dkim_nurse@web.com", plan: "Monthly", planType: "Monthly", status: "Active", amount: "$19.00", renewalDate: "Jan 15, 2024" },
  { id: "5", name: "Lisa Thompson", email: "lisa.t@medprep.org", plan: "Annual", planType: "Annual", status: "Active", amount: "$199.00", renewalDate: "Feb 02, 2024" },
];

// ─── Subscription Plans ───────────────────────────────────────────────────────

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  { id: "1", name: "Premium Annual", icon: "⭐", price: "$199.00", billingCycle: "Yearly", visibility: "Public", activeSubscribers: 842, subscriberUnit: "users" },
  { id: "2", name: "Basic Monthly", icon: "👤", price: "$19.00", billingCycle: "Monthly", visibility: "Public", activeSubscribers: 398, subscriberUnit: "users" },
  { id: "3", name: "Legacy Lifetime", icon: "🔒", price: "$499.00", billingCycle: "One-time", visibility: "Hidden", activeSubscribers: 112, subscriberUnit: "users" },
  { id: "4", name: "Enterprise Tier", icon: "📊", price: "$1,200.00", billingCycle: "Yearly", visibility: "Public", activeSubscribers: 15, subscriberUnit: "teams" },
];

// ─── Billing Issues ───────────────────────────────────────────────────────────

export const FAILED_PAYMENTS: FailedPayment[] = [
  { id: "1", name: "Sarah Jenkins", email: "sarah.j@example.com", errorType: "Payment Method Error", errorColor: "text-red-500", attemptDate: "Oct 24, 2023 09:12 AM", amount: "$149.00", attempts: "2 / 3", action: "retry" },
  { id: "2", name: "Marcus Thorne", email: "m.thorne@hospital.edu", errorType: "Insufficient Funds", errorColor: "text-amber-500", attemptDate: "Oct 23, 2023 11:45 PM", amount: "$49.00", attempts: "1 / 3", action: "retry" },
  { id: "3", name: "Elena Rodriguez", email: "e.rodriguez@medcenter.org", errorType: "Expired Card", errorColor: "text-slate-500", attemptDate: "Oct 22, 2023 02:20 PM", amount: "$149.00", attempts: "3 / 3", action: "contact" },
];

export const REFUND_REQUESTS: RefundRequest[] = [
  { id: "1", name: "Dr. Lisa Wu", email: "l.wu@university.edu", originalAmount: "$299.00", reason: "Accidental duplicate purchase", requestDate: "Oct 25, 2023", status: "Pending" },
  { id: "2", name: "Kevin Smith", email: "ksmith@gmail.com", originalAmount: "$49.00", reason: "Subscription cancelled late", requestDate: "Oct 24, 2023", status: "Processed" },
];

export const WEBHOOK_LOGS: WebhookLog[] = [
  { time: "14:23:12", level: "200 OK", event: "invoice.payment_failed", id: "evt_L3O97hY2eZvKYlo2..." },
  { time: "14:15:05", level: "200 OK", event: "customer.subscription.deleted", id: "evt_2PLlmY9IWvKY5o9..." },
  { time: "13:58:44", level: "500 ERR", event: "charge.refunded", id: "evt_3L2FYh4cXvKYla1...", note: "Webhook signature mismatch" },
  { time: "13:42:19", level: "200 OK", event: "invoice.paid", id: "evt_5KlXlY2gZvKYld8..." },
];