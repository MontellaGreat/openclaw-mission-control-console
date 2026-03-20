import type { AgentRead } from "@/api/generated/model";

type AgentCardActivity = {
  boardNameById?: Map<string, string>;
  latestActivityByAgentId?: Map<string, string>;
};

function tone(status?: string | null) {
  const value = (status ?? "").toLowerCase();
  if (value.includes("online") || value.includes("working") || value.includes("busy")) {
    return "bg-emerald-100 text-emerald-700";
  }
  if (value.includes("offline") || value.includes("error")) {
    return "bg-rose-100 text-rose-700";
  }
  if (value.includes("idle")) {
    return "bg-amber-100 text-amber-700";
  }
  return "bg-slate-200 text-slate-700";
}

function label(status?: string | null) {
  const value = (status ?? "").trim();
  if (!value) return "未知";
  if (value === "online") return "在线";
  if (value === "offline") return "离线";
  if (value === "busy") return "忙碌";
  if (value === "working") return "执行中";
  if (value === "idle") return "空闲";
  if (value === "error") return "异常";
  return value;
}

function formatTime(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AgentCardsOverview({
  agents,
  boardNameById,
  latestActivityByAgentId,
}: { agents: AgentRead[] } & AgentCardActivity) {
  const online = agents.filter((agent) => {
    const status = (agent.status ?? "").toLowerCase();
    return status.includes("online") || status.includes("working") || status.includes("busy");
  }).length;
  const offline = agents.filter((agent) => (agent.status ?? "").toLowerCase().includes("offline")).length;
  const withoutSession = agents.filter((agent) => !agent.openclaw_session_id).length;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">员工一览</h3>
          <p className="mt-1 text-sm text-slate-500">延续 `crshdn/mission-control` 风格，优先看谁在线、谁空闲、谁掉线、谁还没绑会话。</p>
        </div>
        <div className="grid grid-cols-3 gap-2 text-sm">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <div className="text-xs text-slate-500">在线</div>
            <div className="mt-1 font-semibold text-slate-900">{online}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <div className="text-xs text-slate-500">离线</div>
            <div className="mt-1 font-semibold text-slate-900">{offline}</div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
            <div className="text-xs text-slate-500">未绑会话</div>
            <div className="mt-1 font-semibold text-slate-900">{withoutSession}</div>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 xl:grid-cols-2">
        {agents.map((agent) => (
          <article key={agent.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-base font-semibold text-slate-900">{agent.name}</div>
                <div className="mt-1 text-sm text-slate-500">{agent.openclaw_session_id || "未绑定会话"}</div>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-medium ${tone(agent.status)}`}>
                {label(agent.status)}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-700 md:grid-cols-2">
              <div>所属看板：{(agent.board_id && boardNameById?.get(agent.board_id)) || agent.board_id || "未分配"}</div>
              <div>最近心跳：{formatTime(agent.last_seen_at)}</div>
              <div>最近更新：{formatTime(agent.updated_at)}</div>
              <div>最近活动：{latestActivityByAgentId?.get(agent.id) || "暂无活动"}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
