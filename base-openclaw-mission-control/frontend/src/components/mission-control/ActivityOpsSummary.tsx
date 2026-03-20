export function ActivityOpsSummary() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">活动与日志观察位</h3>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-4">
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          当前页负责跨 board 活动流，不只是消息列表。
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          当前已接入任务、审批、Agent、chat / command 四类实时事件。
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          下一步优先补异常聚类、时间过滤、任务回跳、节点回跳。
        </div>
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          长期目标是演进成真正的日志 / 告警页。
        </div>
      </div>
    </section>
  );
}
