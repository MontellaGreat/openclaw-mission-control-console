"use client";

export const dynamic = "force-dynamic";

import Link from "next/link";
import { ArrowUpRight, Bot, LayoutGrid, Shield, Timer } from "lucide-react";

import { DashboardSidebar } from "@/components/organisms/DashboardSidebar";
import { DashboardShell } from "@/components/templates/DashboardShell";
import { ConsoleHero } from "@/components/mission-control/ConsoleHero";
import { StarOfficeEmbed } from "@/components/mission-control/StarOfficeEmbed";
import { StaffOverview } from "@/components/mission-control/StaffOverview";
import { TaskRail } from "@/components/mission-control/TaskRail";
import { dashboardSeed } from "@/lib/mission-control/dashboard-seed";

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

function InfoBlock({ title, rows }: { title: string; rows: Array<{ label: string; value: string }> }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <div className="mt-4 divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start justify-between gap-3 px-3 py-2">
            <span className="text-sm text-slate-500">{row.label}</span>
            <span className="text-right text-sm font-medium text-slate-800">{row.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function DashboardPage() {
  return (
    <DashboardShell>
      <DashboardSidebar />
      <main className="flex-1 overflow-y-auto bg-slate-50">
        <div className="p-4 md:p-8">
          <ConsoleHero
            title="自有 OpenClaw 控制中心"
            summary="首页主位已经纠正回控制中心面板。当前以 Mission Control 为基站，Star Office 作为独立页和首页嵌入模块存在，不再反客为主。"
            status="控制中心面板为主，Star Office 为接入模块"
            details={[
              { label: "在线 Agent", value: String(dashboardSeed.metrics.onlineAgents) },
              { label: "运行任务", value: String(dashboardSeed.metrics.runningTasks) },
              { label: "待审批", value: String(dashboardSeed.metrics.pendingApprovals) },
              { label: "活跃会话", value: String(dashboardSeed.metrics.activeSessions) },
            ]}
          />

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <MetricCard title="Online Agents" value={String(dashboardSeed.metrics.onlineAgents)} hint="多 Agent 团队已接入" icon={<Bot className="h-4 w-4" />} />
            <MetricCard title="Tasks In Progress" value={String(dashboardSeed.metrics.runningTasks)} hint="任务态势已进入首页" icon={<LayoutGrid className="h-4 w-4" />} />
            <MetricCard title="Approvals" value={String(dashboardSeed.metrics.pendingApprovals)} hint="审批链仍保留首页观察位" icon={<Shield className="h-4 w-4" />} />
            <MetricCard title="Active Sessions" value={String(dashboardSeed.metrics.activeSessions)} hint="控制台正在从方案切到真实运行" icon={<Timer className="h-4 w-4" />} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
            <InfoBlock title="Workload" rows={dashboardSeed.workload} />
            <InfoBlock title="Gateway Health" rows={dashboardSeed.gateway} />
            <InfoBlock title="Current Focus" rows={dashboardSeed.focus} />
          </div>

          <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <TaskRail />
            <StaffOverview />
          </section>

          <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_0.8fr]">
            <StarOfficeEmbed />
            <section className="rounded-xl border border-slate-200 bg-white p-4 md:p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">Star Office 已接入</h3>
                  <p className="mt-1 text-sm text-slate-500">Star Office 保留独立页和首页嵌入位，但首页主位已经回到控制中心面板。</p>
                </div>
                <Link
                  href="/star-office"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  打开独立页
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3">`/` 默认进入控制中心 Dashboard</div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3">`/star-office` 为控制台内独立办公室页</div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-3">`/star-office/` 保留原始办公室单独访问能力</div>
              </div>
            </section>
          </section>
        </div>
      </main>
    </DashboardShell>
  );
}
