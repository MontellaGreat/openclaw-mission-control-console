import type { GatewayRead } from "@/api/generated/model";

export function GatewayOpsSummary({ gateways }: { gateways: GatewayRead[] }) {
  const total = gateways.length;
  const named = gateways.filter((gateway) => gateway.name).length;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Gateway 运营摘要</h3>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate-500">总 Gateway</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{total}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate-500">已命名</div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{named}</div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="text-xs uppercase tracking-wider text-slate-500">当前判断</div>
          <div className="mt-2 text-sm font-medium text-slate-900">Gateway 已接入控制中心，下一步重点是把节点与任务链路打通。</div>
        </div>
      </div>
    </section>
  );
}
