// Auto-generated configuration for VFS Global Egypt AutoBot

export const config = {
  botName: "VFS Global Egypt",
  country: "Egypt",
  provider: "VFS Global",
  destination: "Schengen",
  loginUrl: "https://visa.vfsglobal.com/egy/en/login",
  centers: [
  "Cairo",
  "Alexandria"
],
  visaCategories: [
  "Tourism",
  "Business",
  "Family Visit",
  "Student",
  "Medical",
  "Transit"
],
  defaultPolling: {
    minIntervalSeconds: 30,
    maxIntervalSeconds: 60,
  },
  alerts: {
    telegram: {
      supportUser: "iqrouter",
    },
    whatsapp: {
      supportNumber: "+201200655872",
    },
  },
} as const;

export type RouteConfig = typeof config;
