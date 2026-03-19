const roadmap = [
  ['阶段 1', '范围冻结 / 文档冻结 / 首页骨架'],
  ['阶段 2', '节点 / Gateway 统一列表与状态摘要'],
  ['阶段 3', '任务 / 会话详情链路'],
  ['阶段 4', '日志 / 告警最小可用版'],
  ['阶段 5', '联调验收与回归'],
];

export function BuildRoadmap() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">实施路线图</h3>
      <div className="mt-4 space-y-3">
        {roadmap.map(([phase, text]) => (
          <div key={phase} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="text-sm font-semibold text-slate-900">{phase}</div>
            <div className="mt-1 text-sm text-slate-600">{text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
