import type { GatewayRead } from "@/api/generated/model";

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

export function GatewayOpsSummary({ gateways }: { gateways: GatewayRead[] }) {
  const total = gateways.length;
  const named = gateways.filter((gateway) => gateway.name).length;
  const withWorkspace = gateways.filter((gateway) => gateway.workspace_root).length;
  const latestUpdated = [...gateways]
    .map((gateway) => gateway.updated_at)
    .filter((value): value is string => Boolean(value))
    .sort()
    .at(-1);

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Gateway 运营摘要</h3>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate-500">总 Gateway</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{total}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate-500">已命名</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{named}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate-500">已配置工作区</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{withWorkspace}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate-500">最近更新</div>
          <div className="mt-2 text-sm font-medium text-slate-900">{formatTime(latestUpdated)}</div>
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
        当前判断：Gateway 已进入控制中心主线。下一步优先补“配置完整度”和“可疑连接标记”，再接节点与任务链路。
      </div>
    </section>
  );
}
