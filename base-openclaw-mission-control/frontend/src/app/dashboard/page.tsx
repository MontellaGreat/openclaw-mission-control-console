"use client";

export const dynamic = "force-dynamic";

import { Bot, LayoutGrid, Shield, Timer } from "lucide-react";

import { useAuth } from "@/auth/clerk";
import { DashboardSidebar } from "@/components/organisms/DashboardSidebar";
import { DashboardShell } from "@/components/templates/DashboardShell";
import { ConsoleHero } from "@/components/mission-control/ConsoleHero";
import { StaffOverview } from "@/components/mission-control/StaffOverview";
import { TaskRail } from "@/components/mission-control/TaskRail";
import { ExecutionBoard } from "@/components/mission-control/ExecutionBoard";
import { BuildRoadmap } from "@/components/mission-control/BuildRoadmap";
import type { SummaryRow } from "@/lib/dashboard/types";
import { useDashboardRealtime } from "@/lib/mission-control/use-dashboard-realtime";
import { cn } from "@/lib/utils";

function MetricCard({
  title,
  value,
  hint,
  icon,
}: {
  title: string;
  value: string;
  hint: string;
  icon: React.ReactNode;
}) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          <p className="mt-2 text-sm text-slate-500">{hint}</p>
        </div>
        <div className="rounded-lg bg-slate-100 p-2 text-slate-700">{icon}</div>
      </div>
    </section>
  );
}

const toneClassByTone: Record<NonNullable<SummaryRow["tone"]>, string> = {
  default: "text-slate-800",
  success: "text-[color:var(--success)]",
  warning: "text-[color:var(--warning)]",
  danger: "text-[color:var(--danger)]",
};

function InfoBlock({ title, rows }: { title: string; rows: SummaryRow[] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <div className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between gap-3 px-3 py-2">
            <span className="text-sm text-slate-500">{row.label}</span>
            <span
              className={cn(
                "text-right text-sm font-medium",
                toneClassByTone[row.tone ?? "default"],
              )}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function DashboardPage() {
  const { isSignedIn } = useAuth();
  const enabled = Boolean(isSignedIn);
  const { agents, dashboard, dashboardTasks, loading } = useDashboardRealtime(enabled);

  const staffAgents = agents.slice(0, 4);

  return (
    <DashboardShell>
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto bg-slate-50">
        <div className="p-4 md:p-8">
          <ConsoleHero
            title="自有 OpenClaw 控制中心"
            summary={dashboard.operatorSummary}
            status={loading ? "正在同步控制台真实数据" : "控制中心主面板已切入真实运行数据"}
            details={[
              { label: "在线 Agent", value: String(dashboard.activeAgentsMetric) },
              { label: "运行任务", value: String(dashboard.tasksInProgressMetric) },
              { label: "待审批", value: String(dashboard.pendingApprovalsTotal) },
              { label: "活跃会话", value: String(dashboard.activeSessions) },
            ]}
          />

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard title="在线 Agent" value={String(dashboard.activeAgentsMetric)} hint="多 Agent 团队已接入" icon={<Bot className="h-4 w-4" />} />
            <MetricCard title="进行中任务" value={String(dashboard.tasksInProgressMetric)} hint="任务态势已切到真实任务状态" icon={<LayoutGrid className="h-4 w-4" />} />
            <MetricCard title="待审批" value={String(dashboard.pendingApprovalsTotal)} hint="审批链改为按 board snapshot 聚合" icon={<Shield className="h-4 w-4" />} />
            <MetricCard title="活跃会话" value={String(dashboard.activeSessions)} hint="会话数暂按 gateway 接线进度保守显示" icon={<Timer className="h-4 w-4" />} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
            <InfoBlock title="Workload" rows={dashboard.workloadRows} />
            <InfoBlock title="Gateway Health" rows={dashboard.gatewayRows} />
            <InfoBlock title="Current Focus" rows={dashboard.throughputRows} />
          </div>

          <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <TaskRail tasks={dashboardTasks} />
            <StaffOverview agents={staffAgents} />
          </section>

          <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1fr]">
            <ExecutionBoard />
            <BuildRoadmap />
          </section>
        </div>
      </main>
    </DashboardShell>
  );
}
