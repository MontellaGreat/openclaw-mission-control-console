import type { GatewaySnapshot } from "@/lib/dashboard/types";

export function selectGatewayConnectionSummary(gatewaySnapshots: GatewaySnapshot[]) {
  const connected = gatewaySnapshots.filter((snapshot) => !snapshot.requestError && snapshot.connected).length;
  const unavailable = gatewaySnapshots.filter((snapshot) => Boolean(snapshot.requestError)).length;
  const issues = gatewaySnapshots.filter((snapshot) => Boolean(snapshot.error || snapshot.mainSessionError) || (!snapshot.requestError && !snapshot.connected)).length;
  return { connected, unavailable, issues };
}

export function selectOnlineAgentCount<T extends { status?: string | null }>(agents: T[]) {
  return agents.filter((agent) => (agent.status ?? "").toLowerCase() === "online").length;
}

export function selectTaskPressure(input: {
  inbox: number;
  inProgress: number;
  review: number;
  done: number;
}) {
  const total = input.inbox + input.inProgress + input.review + input.done;
  const blockedPressure = input.review + input.inProgress;
  return { total, blockedPressure };
}
