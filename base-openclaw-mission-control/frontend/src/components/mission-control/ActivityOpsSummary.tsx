export function ActivityOpsSummary() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">活动与日志观察位</h3>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">这个页面后续承担“日志 / 告警页”的角色。</div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">当前先保留原始活动流能力，再逐步叠加异常聚类和任务/节点反查。</div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">下一刀优先做：异常聚类、时间过滤、任务回跳。</div>
      </div>
    </section>
  );
}
