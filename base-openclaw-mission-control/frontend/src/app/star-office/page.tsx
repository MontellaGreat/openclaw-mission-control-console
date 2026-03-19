"use client";

export const dynamic = "force-dynamic";

import { DashboardSidebar } from "@/components/organisms/DashboardSidebar";
import { DashboardShell } from "@/components/templates/DashboardShell";
import { StarOfficeEmbed } from "@/components/mission-control/StarOfficeEmbed";

export default function StarOfficePage() {
  return (
    <DashboardShell>
      <DashboardSidebar />
      <main className="min-w-0 p-0">
        <StarOfficeEmbed compact />
      </main>
    </DashboardShell>
  );
}
