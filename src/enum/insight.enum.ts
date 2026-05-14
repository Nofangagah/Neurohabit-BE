export const TrendEnum = {
  STABLE: "STABLE",
  UP: "UP",
  DOWN: "DOWN",
} as const;

export type TrendEnum =
  (typeof TrendEnum)[keyof typeof TrendEnum];

export const RiskLevelEnum = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
} as const;

export type RiskLevelEnum =
  (typeof RiskLevelEnum)[keyof typeof RiskLevelEnum];

export const PeriodEnum = {
  DAILY: "DAILY",
  WEEKLY: "WEEKLY",
  MONTHLY: "MONTHLY",
} as const;

export type PeriodEnum =
  (typeof PeriodEnum)[keyof typeof PeriodEnum];