import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";

import { ApiError } from "@/api/mutator";
import {
  type listActivityApiV1ActivityGetResponse,
  useListActivityApiV1ActivityGet,
} from "@/api/generated/activity/activity";
import {
  type listAgentsApiV1AgentsGetResponse,
  useListAgentsApiV1AgentsGet,
} from "@/api/generated/agents/agents";
import {
  type getBoardSnapshotApiV1BoardsBoardIdSnapshotGetResponse,
  type listBoardsApiV1BoardsGetResponse,
  getGetBoardSnapshotApiV1BoardsBoardIdSnapshotGetQueryOptions,
  useListBoardsApiV1BoardsGet,
} from "@/api/generated/boards/boards";
import {
  type listGatewaysApiV1GatewaysGetResponse,
  getGatewaysStatusApiV1GatewaysStatusGetQueryOptions,
  useListGatewaysApiV1GatewaysGet,
} from "@/api/generated/gateways/gateways";
import type { ActivityEventRead, BoardSnapshot, TaskCardRead } from "@/api/generated/model";
import type { GatewaySnapshot } from "@/lib/dashboard/types";
import { useDashboardState } from "@/lib/mission-control/use-dashboard-state";

export function useDashboardRealtime(enabled: boolean) {
  const boardsQuery = useListBoardsApiV1BoardsGet<listBoardsApiV1BoardsGetResponse, ApiError>(undefined, {
    query: {
      enabled,
      refetchInterval: 30_000,
      refetchOnMount: "always",
    },
  });

  const agentsQuery = useListAgentsApiV1AgentsGet<listAgentsApiV1AgentsGetResponse, ApiError>(undefined, {
    query: {
      enabled,
      refetchInterval: 15_000,
      refetchOnMount: "always",
    },
  });

  const gatewaysQuery = useListGatewaysApiV1GatewaysGet<listGatewaysApiV1GatewaysGetResponse, ApiError>(undefined, {
    query: {
      enabled,
      refetchInterval: 30_000,
      refetchOnMount: "always",
    },
  });

  const activityQuery = useListActivityApiV1ActivityGet<listActivityApiV1ActivityGetResponse, ApiError>(
    { limit: 20, offset: 0 },
    {
      query: {
        enabled,
        refetchInterval: 15_000,
        refetchOnMount: "always",
      },
    },
  );


  const boards = useMemo(
    () => (boardsQuery.data?.status === 200 ? (boardsQuery.data.data.items ?? []) : []),
    [boardsQuery.data],
  );
  const agents = useMemo(
    () => (agentsQuery.data?.status === 200 ? (agentsQuery.data.data.items ?? []) : []),
    [agentsQuery.data],
  );
  const gateways = useMemo(
    () => (gatewaysQuery.data?.status === 200 ? (gatewaysQuery.data.data.items ?? []) : []),
    [gatewaysQuery.data],
  );
  const recentActivity = useMemo(
    () => (activityQuery.data?.status === 200 ? (activityQuery.data.data.items ?? []) : []),
    [activityQuery.data],
  );
  const boardSnapshots = useQueries({
    queries: boards.map((board) =>
      getGetBoardSnapshotApiV1BoardsBoardIdSnapshotGetQueryOptions(board.id, {
        query: {
          enabled,
          refetchInterval: 30_000,
          refetchOnMount: "always",
        },
      }),
    ),
  });

  const gatewayStatusQueries = useQueries({
    queries: boards.map((board) =>
      getGatewaysStatusApiV1GatewaysStatusGetQueryOptions(
        { board_id: board.id },
        {
          query: {
            enabled,
            refetchInterval: 15_000,
            refetchOnMount: "always",
          },
        },
      ),
    ),
  });

  const snapshotPayloads = useMemo(
    () =>
      boardSnapshots
        .map((query) => query.data)
        .filter(
          (response): response is getBoardSnapshotApiV1BoardsBoardIdSnapshotGetResponse => response?.status === 200,
        )
        .map((response) => response.data as BoardSnapshot),
    [boardSnapshots],
  );

  const allTasks = useMemo(() => snapshotPayloads.flatMap((snapshot) => snapshot.tasks ?? []), [snapshotPayloads]);

  const pendingApprovalsTotal = useMemo(
    () => snapshotPayloads.reduce((sum, snapshot) => sum + (snapshot.pending_approvals_count ?? snapshot.approvals?.filter((item) => item.status === "pending").length ?? 0), 0),
    [snapshotPayloads],
  );

  const taskMetrics = useMemo(
    () =>
      allTasks.reduce(
        (acc, task) => {
          switch (task.status) {
            case "inbox":
              acc.inbox += 1;
              break;
            case "in_progress":
              acc.inProgress += 1;
              break;
            case "review":
              acc.review += 1;
              break;
            case "done":
              acc.done += 1;
              break;
            default:
              break;
          }
          return acc;
        },
        { inbox: 0, inProgress: 0, review: 0, done: 0 },
      ),
    [allTasks],
  );

  const completionDaysCount = useMemo(() => {
    const daySet = new Set(
      allTasks
        .filter((task) => task.status === "done")
        .map((task) => task.updated_at?.slice(0, 10))
        .filter(Boolean),
    );
    return daySet.size;
  }, [allTasks]);

  const gatewaySnapshots = useMemo<GatewaySnapshot[]>(() => {
    return boards.map((board, index) => {
      const response = gatewayStatusQueries[index]?.data;
      const status = response?.status === 200 ? response.data : null;
      const requestError = gatewayStatusQueries[index]?.error ? "gateway status unavailable" : null;

      return {
        gatewayId: board.gateway_id ?? `board-${board.id}`,
        boardId: board.id,
        boardName: board.name,
        connected: status?.connected ?? false,
        gatewayUrl: status?.gateway_url ?? null,
        sessionsCount: status?.sessions_count ?? 0,
        sessions: status?.sessions ?? [],
        mainSession: status?.main_session ?? null,
        mainSessionError: status?.main_session_error ?? null,
        error: status?.error ?? null,
        requestError,
      };
    });
  }, [boards, gatewayStatusQueries]);

  const dashboard = useDashboardState({
    agentsLength: agents.length,
    onlineAgents: agents.filter((agent) => (agent.status ?? "offline") === "online").length,
    inboxTasksMetric: taskMetrics.inbox,
    inProgressTasksMetric: taskMetrics.inProgress,
    reviewTasksMetric: taskMetrics.review,
    doneTasksMetric: taskMetrics.done,
    tasksInProgressMetric: taskMetrics.inProgress,
    errorRateMetric: pendingApprovalsTotal > 0 && allTasks.length > 0 ? (pendingApprovalsTotal / allTasks.length) * 100 : 0,
    throughputTotal: taskMetrics.done,
    completionDaysCount,
    gatewayTargetsLength: gateways.length,
    gatewaySnapshots,
    pendingApprovalsTotal,
    recentLogs: recentActivity as ActivityEventRead[],
  });

  const dashboardTasks = useMemo<TaskCardRead[]>(
    () =>
      allTasks
        .slice()
        .sort((left, right) => new Date(right.updated_at).getTime() - new Date(left.updated_at).getTime())
        .slice(0, 4),
    [allTasks],
  );

  const loading =
    boardsQuery.isLoading ||
    agentsQuery.isLoading ||
    gatewaysQuery.isLoading ||
    activityQuery.isLoading ||
    gatewayStatusQueries.some((query) => query.isLoading);

  return {
    boards,
    agents,
    gateways,
    recentActivity,
    gatewaySnapshots,
    dashboard,
    dashboardTasks,
    loading,
  };
}
