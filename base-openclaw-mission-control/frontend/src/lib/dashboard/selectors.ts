import type { ActivityEventRead } from "@/api/generated/model";
import type { DashboardDerivedState, GatewaySnapshot, SummaryRow } from "./types";

const DASH = "—";
const DASHBOARD_RANGE_LABEL = "7 days";
const DASHBOARD_RANGE_DAYS = 7;
const numberFormatter = new Intl.NumberFormat("en-US");

const formatCount = (value: number): string =>
  Number.isFinite(value) ? numberFormatter.format(Math.max(0, Math.round(value))) : "0";

const formatPercent = (value: number): string =>
  Number.isFinite(value) ? `${value.toFixed(1)}%` : DASH;

const formatPerDay = (total: number, days: number): string => {
  if (!Number.isFinite(total) || !Number.isFinite(days) || days <= 0) return DASH;
  return `${(total / days).toFixed(1)}/day`;
};

export function buildDashboardDerivedState(args: {
  agentsLength: number;
  onlineAgents: number;
  inboxTasksMetric: number;
  inProgressTasksMetric: number;
  reviewTasksMetric: number;
  doneTasksMetric: number;
  tasksInProgressMetric: number;
  errorRateMetric: number;
  throughputTotal: number;
  completionDaysCount: number;
  gatewayTargetsLength: number;
  gatewaySnapshots: GatewaySnapshot[];
  pendingApprovalsTotal: number;
  recentLogs: ActivityEventRead[];
}): DashboardDerivedState {
  const {
    agentsLength: _agentsLength,
    onlineAgents,
    inboxTasksMetric,
    inProgressTasksMetric,
    reviewTasksMetric,
    doneTasksMetric,
    tasksInProgressMetric,
    errorRateMetric,
    throughputTotal,
    completionDaysCount,
    gatewayTargetsLength,
    gatewaySnapshots,
    pendingApprovalsTotal,
    recentLogs,
  } = args;

  const tasksTotal = inboxTasksMetric + inProgressTasksMetric + reviewTasksMetric + doneTasksMetric;
  const reviewBacklogRatio = inProgressTasksMetric > 0 ? reviewTasksMetric / inProgressTasksMetric : null;
  const gatewayConnectedCount = gatewaySnapshots.filter((snapshot) => !snapshot.requestError && snapshot.connected).length;
  const gatewayDisconnectedCount = gatewaySnapshots.filter((snapshot) => !snapshot.requestError && !snapshot.connected).length;
  const gatewayUnavailableCount = gatewaySnapshots.filter((snapshot) => Boolean(snapshot.requestError)).length;
  const gatewayHealthErrorCount = gatewaySnapshots.filter((snapshot) => Boolean(snapshot.error || snapshot.mainSessionError)).length;
  const countedSessions = gatewaySnapshots.reduce((sum, snapshot) => sum + Math.max(0, snapshot.sessionsCount), 0);
  const activeSessions = countedSessions;

  const gatewayStatusLabel = gatewayTargetsLength === 0
    ? "Not configured"
    : gatewayConnectedCount === gatewayTargetsLength
      ? "All connected"
      : gatewayConnectedCount > 0
        ? "Partially connected"
        : gatewayUnavailableCount === gatewayTargetsLength
          ? "Unavailable"
          : "Disconnected";

  const gatewayBadgeTone: "online" | "offline" | "neutral" =
    gatewayStatusLabel === "All connected"
      ? "online"
      : gatewayStatusLabel === "Not configured"
        ? "neutral"
        : "offline";

  const gatewayStatusTone: SummaryRow["tone"] =
    gatewayStatusLabel === "All connected"
      ? "success"
      : gatewayStatusLabel === "Not configured"
        ? "default"
        : gatewayStatusLabel === "Partially connected" || gatewayStatusLabel === "Disconnected"
          ? "warning"
          : "danger";

  const operatorSummary =
    gatewayConnectedCount === 0 && gatewayTargetsLength > 0
      ? "网关未连通，当前优先检查网关配置与连接状态。"
      : pendingApprovalsTotal > 0
        ? `当前有 ${formatCount(pendingApprovalsTotal)} 个待审批事项，优先处理阻塞任务。`
        : errorRateMetric > 0
          ? `近 ${DASHBOARD_RANGE_LABEL} 内存在异常波动，建议优先查看最近活动与失败任务。`
          : "系统整体稳定，可以继续查看任务流、节点与会话状态。";

  const workloadRows: SummaryRow[] = [
    { label: "Total work items", value: formatCount(tasksTotal) },
    { label: "Inbox", value: formatCount(inboxTasksMetric) },
    { label: "In progress", value: formatCount(inProgressTasksMetric), tone: inProgressTasksMetric > 0 ? "warning" : "default" },
    { label: "In review", value: formatCount(reviewTasksMetric) },
    { label: "Completed", value: formatCount(doneTasksMetric), tone: doneTasksMetric > 0 ? "success" : "default" },
  ];

  const throughputRows: SummaryRow[] = [
    { label: "Completed tasks", value: formatCount(throughputTotal) },
    { label: "Average throughput", value: formatPerDay(throughputTotal, DASHBOARD_RANGE_DAYS) },
    { label: "Error rate", value: formatPercent(errorRateMetric), tone: errorRateMetric > 0 ? "warning" : "success" },
    { label: "Completion consistency", value: `${formatCount(completionDaysCount)} active days`, tone: completionDaysCount >= Math.ceil(DASHBOARD_RANGE_DAYS * 0.75) ? "success" : "default" },
    {
      label: "Review backlog ratio",
      value: reviewBacklogRatio !== null ? `${reviewBacklogRatio.toFixed(2)}x` : reviewTasksMetric > 0 ? "∞" : "0.00x",
      tone: reviewBacklogRatio !== null ? (reviewBacklogRatio > 1 ? "warning" : "success") : reviewTasksMetric > 0 ? "warning" : "success",
    },
  ];

  const gatewayRows: SummaryRow[] = [
    { label: "Gateway status", value: gatewayStatusLabel, tone: gatewayStatusTone },
    { label: "Configured gateways", value: formatCount(gatewayTargetsLength) },
    { label: "Connected gateways", value: formatCount(gatewayConnectedCount), tone: gatewayConnectedCount > 0 ? "success" : "default" },
    { label: "Unavailable gateways", value: formatCount(gatewayUnavailableCount), tone: gatewayUnavailableCount > 0 ? "danger" : "default" },
    { label: "Gateways with issues", value: formatCount(gatewayHealthErrorCount + gatewayDisconnectedCount), tone: gatewayHealthErrorCount + gatewayDisconnectedCount > 0 ? "warning" : "success" },
  ];

  return {
    activeAgentsMetric: onlineAgents,
    tasksTotal,
    tasksInProgressMetric,
    errorRateMetric,
    throughputTotal,
    reviewTasksMetric,
    inProgressTasksMetric,
    pendingApprovalsTotal,
    activeSessions,
    gatewayStatusLabel,
    gatewayBadgeTone,
    gatewayStatusTone,
    operatorSummary,
    workloadRows,
    throughputRows,
    gatewayRows,
    recentLogs,
  };
}
