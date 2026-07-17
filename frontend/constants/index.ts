export const ROUTES = {
  HOME: "/",
  DASHBOARD: "/dashboard",
  APPLICATIONS: "/applications",
  ANALYTICS: "/analytics",
  SETTINGS: "/settings",
} as const;

export const APP_CONFIG = {
  NAME: "TrueTerms AI",
  TAGLINE: "Loan Decision Intelligence Platform",
  SUPPORT_EMAIL: "support@trueterm.ai",
} as const;

export const STATUS_COLORS = {
  APPROVED: "status-green",
  PENDING: "status-amber",
  REJECTED: "status-red",
} as const;
