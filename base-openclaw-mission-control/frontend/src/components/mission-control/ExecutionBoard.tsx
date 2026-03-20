const slices = [
  {
    id: 'slice-01',
    title: '首页控制中心强化',
    scope: 'Dashboard 首页的主判断区、任务态势、员工一览、运营摘要',
    status: '进行中',
  },
  {
    id: 'slice-02',
    title: '节点 / Gateway 统一视图',
    scope: 'Gateways 页加入状态摘要，下一步补节点视图与详情抽屉',
    status: '待推进',
  },
  {
    id: 'slice-03',
    title: '任务 / 会话详情链路',
    scope: '从首页或日志入口进入任务详情、执行时间轴、错误摘要',
    status: '待推进',
  },
  {
    id: 'slice-04',
    title: '日志 / 告警页',
    scope: '从 Activity 过渡到日志/告警观察位与异常聚类',
    status: '待推进',
  },
  {
    id: 'slice-05',
    title: '真实接口接线',
    scope: '把当前种子数据逐步替换成真实 hooks / selector / adapter',
    status: '待推进',
  },
];

export function ExecutionBoard() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div>
        <h3 className="text-lg font-semibold text-slate-900">当前实施切片</h3>
        <p className="mt-1 text-sm text-slate-500">按主文档确定的执行顺序推进，不再停留在方案描述。</p>
      </div>
      <div className="mt-4 space-y-3">
        {slices.map((slice) => (
          <article key={slice.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-base font-semibold text-slate-900">{slice.title}</div>
              <div className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-700">{slice.status}</div>
            </div>
            <div className="mt-2 text-sm text-slate-600">{slice.scope}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
