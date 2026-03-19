type AgentLike = { id: string; name: string; status?: string | null; board_id?: string | null; last_seen_at?: string | null };

export function selectAgentDisplayRows<T extends AgentLike>(agents: T[]) {
  return [...agents]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((agent) => ({
      id: agent.id,
      name: agent.name,
      status: (agent.status ?? "offline").toLowerCase(),
      boardId: agent.board_id ?? null,
      lastSeenAt: agent.last_seen_at ?? null,
    }));
}

export function selectBoardScopedAgents<T extends AgentLike>(agents: T[], boardId?: string | null) {
  if (!boardId) return agents;
  return agents.filter((agent) => agent.board_id === boardId);
}
