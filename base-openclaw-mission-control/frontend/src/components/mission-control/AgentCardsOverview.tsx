import type { AgentRead } from "@/api/generated/model";

function tone(status?: string | null) {
  const value = (status ?? "").toLowerCase();
  if (value.includes("online") || value.includes("working") || value.includes("busy")) {
    return "bg-emerald-100 text-emerald-700";
  }
  if (value.includes("offline") || value.includes("error")) {
    return "bg-rose-100 text-rose-700";
  }
  return "bg-slate-200 text-slate-700";
}

export function AgentCardsOverview({ agents }: { agents: AgentRead[] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">员工一览</h3>
          <p className="mt-1 text-sm text-slate-500">延续 `crshdn/mission-control` 风格，用卡片式视图先看谁在工作、谁空闲、谁异常。</p>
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
                {agent.status || "unknown"}
              </span>
            </div>
            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <div>Board：{agent.board_id || "未分配"}</div>
              <div>最近更新时间：{agent.updated_at || "—"}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
