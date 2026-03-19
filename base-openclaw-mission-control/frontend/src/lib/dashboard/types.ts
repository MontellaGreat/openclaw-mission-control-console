import type { ActivityEventRead } from "@/api/generated/model";

export type SessionSummary = {
  key: string;
  title: string;
  subtitle: string;
  usage: string;
  lastSeenAt: string | null;
  isMain: boolean;
};

export type SummaryRow = {
  label: string;
  value: string;
  tone?: "default" | "success" | "warning" | "danger";
};

export type GatewayTarget = {
  gatewayId: string;
  boardId: string;
  boardName: string;
};

export type GatewaySnapshot = GatewayTarget & {
  connected: boolean;
  gatewayUrl: string | null;
  sessionsCount: number;
  sessions: unknown[];
  mainSession: unknown | null;
  mainSessionError: string | null;
  error: string | null;
  requestError: string | null;
};

export type DashboardDerivedState = {
  activeAgentsMetric: number;
  tasksTotal: number;
  tasksInProgressMetric: number;
  errorRateMetric: number;
  throughputTotal: number;
  reviewTasksMetric: number;
  inProgressTasksMetric: number;
  pendingApprovalsTotal: number;
  activeSessions: number;
  gatewayStatusLabel: string;
  gatewayBadgeTone: "online" | "offline" | "neutral";
  gatewayStatusTone: SummaryRow["tone"];
  operatorSummary: string;
  workloadRows: SummaryRow[];
  throughputRows: SummaryRow[];
  gatewayRows: SummaryRow[];
  recentLogs: ActivityEventRead[];
};
