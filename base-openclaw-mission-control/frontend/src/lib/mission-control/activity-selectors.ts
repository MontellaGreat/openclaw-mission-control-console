import type { ActivityEventRead } from "@/api/generated/model";

export function selectRecentActivity(events: ActivityEventRead[], limit = 8) {
  return [...events]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, limit);
}

export function selectActivityEventLabel(eventType: string) {
  if (eventType === "task.comment") return "Comment";
  if (eventType === "task.created") return "Created";
  if (eventType === "task.status_changed") return "Status";
  if (eventType === "board.chat") return "Chat";
  if (eventType === "board.command") return "Command";
  if (eventType.startsWith("approval.")) return "Approval";
  if (eventType.startsWith("agent.")) return "Agent";
  return "Event";
}
