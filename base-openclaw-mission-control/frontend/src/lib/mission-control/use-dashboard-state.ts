import { useMemo } from "react";

import type { ActivityEventRead } from "@/api/generated/model";
import type { GatewaySnapshot } from "@/lib/dashboard/types";
import { buildDashboardDerivedState } from "@/lib/dashboard/selectors";

export function useDashboardState(args: {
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
}) {
  return useMemo(
    () => buildDashboardDerivedState(args),
    [
      args.agentsLength,
      args.onlineAgents,
      args.inboxTasksMetric,
      args.inProgressTasksMetric,
      args.reviewTasksMetric,
      args.doneTasksMetric,
      args.tasksInProgressMetric,
      args.errorRateMetric,
      args.throughputTotal,
      args.completionDaysCount,
      args.gatewayTargetsLength,
      args.gatewaySnapshots,
      args.pendingApprovalsTotal,
      args.recentLogs,
    ],
  );
}
