const tasks = [
  { title: "首页纠偏", status: "进行中", owner: "main" },
  { title: "Star Office 接入", status: "已完成", owner: "tieshou" },
  { title: "Dashboard 第二轮", status: "进行中", owner: "pianchang" },
  { title: "节点页切片", status: "待开始", owner: "tieshou" },
];

export function TaskRail() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">任务态势</h3>
      <div className="mt-4 space-y-3">
        {tasks.map((task) => (
          <div key={task.title} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-medium text-slate-900">{task.title}</div>
              <div className="text-xs text-slate-500">{task.status}</div>
            </div>
            <div className="mt-1 text-xs text-slate-500">负责人：{task.owner}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
