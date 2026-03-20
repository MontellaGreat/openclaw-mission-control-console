import type { TaskCardRead } from "@/api/generated/model";

type TaskRailProps = {
  tasks?: TaskCardRead[];
};

const fallbackTasks = [
  { id: "fallback-1", title: "首页纠偏", status: "in_progress", assignee: "main" },
  { id: "fallback-2", title: "Dashboard 第二轮", status: "review", assignee: "tieshou" },
];

const statusLabelMap: Record<string, string> = {
  inbox: "待处理",
  in_progress: "进行中",
  review: "待复核",
  done: "已完成",
};

export function TaskRail({ tasks }: TaskRailProps) {
  const rows = tasks && tasks.length > 0 ? tasks : fallbackTasks;

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">任务态势</h3>
      <div className="mt-4 space-y-3">
        {rows.map((task) => (
          <div key={task.id} className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm font-medium text-slate-900">{task.title}</div>
              <div className="text-xs text-slate-500">{statusLabelMap[task.status ?? ""] ?? "未知"}</div>
            </div>
            <div className="mt-1 text-xs text-slate-500">负责人：{task.assignee ?? "未分配"}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
