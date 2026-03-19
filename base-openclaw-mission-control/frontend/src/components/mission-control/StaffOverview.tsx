type StaffItem = {
  name: string;
  role: string;
  status: string;
  currentTask: string;
  lastUpdate: string;
};

const staff: StaffItem[] = [
  { name: "main", role: "总控", status: "执行中", currentTask: "控制中心首页纠偏", lastUpdate: "刚刚" },
  { name: "tieshou", role: "研发执行", status: "执行中", currentTask: "前端切片", lastUpdate: "2 分钟前" },
  { name: "pianchang", role: "UI / UX", status: "待命", currentTask: "Dashboard 细化", lastUpdate: "5 分钟前" },
  { name: "tanzhen", role: "调研", status: "待命", currentTask: "参考项目复核", lastUpdate: "8 分钟前" },
];

export function StaffOverview() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">员工一览</h3>
          <p className="mt-1 text-sm text-slate-500">吸收 `crshdn/mission-control` 风格，先用卡片化概览表达团队工作态。</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-3 xl:grid-cols-2">
        {staff.map((item) => (
          <div key={item.name} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-base font-semibold text-slate-900">{item.name}</div>
                <div className="text-sm text-slate-500">{item.role}</div>
              </div>
              <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-medium text-slate-700">{item.status}</span>
            </div>
            <div className="mt-3 text-sm text-slate-700">当前任务：{item.currentTask}</div>
            <div className="mt-2 text-xs text-slate-500">最近更新：{item.lastUpdate}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
