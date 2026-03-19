import type { GatewaySnapshot } from "@/lib/dashboard/types";

export function selectGatewayDisplayRows(gatewaySnapshots: GatewaySnapshot[]) {
  return gatewaySnapshots.map((snapshot) => ({
    gatewayId: snapshot.gatewayId,
    boardId: snapshot.boardId,
    boardName: snapshot.boardName,
    connected: snapshot.connected,
    gatewayUrl: snapshot.gatewayUrl,
    sessionsCount: snapshot.sessionsCount,
    hasIssue: Boolean(snapshot.requestError || snapshot.error || snapshot.mainSessionError),
  }));
}
