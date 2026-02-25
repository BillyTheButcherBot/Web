import type { Metadata } from "next";
import SystemMetricsSection from "@/components/dashboard/SystemMetricsSection";
import QuickActionsSection from "@/components/dashboard/QuickActionsSection";

export const metadata: Metadata = {
  title: "System | Billy Dashboard",
  description: "System Metriken & Status",
};

export default function SystemPage() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12">
        <QuickActionsSection />
      </div>
      <div className="col-span-12 md:col-span-6 xl:col-span-4">
        <SystemMetricsSection />
      </div>
    </div>
  );
}
