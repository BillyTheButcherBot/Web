import type { Metadata } from "next";
import QuickActionsSection from "@/components/dashboard/QuickActionsSection";
import SystemMetricsSection from "@/components/dashboard/SystemMetricsSection";
import UpdatesSecuritySection from "@/components/dashboard/UpdatesSecuritySection";

export const metadata: Metadata = {
  title: "Billy Dashboard",
  description: "Personal Dashboard für Marlon & Billy",
};

export default function Home() {
  return (
    <div className="space-y-6">
      {/* Quick Actions - Full Width */}
      <div>
        <QuickActionsSection />
      </div>

      {/* Row 1: System + Security */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SystemMetricsSection />
        <UpdatesSecuritySection />
      </div>

      {/* Row 2: Coming Soon */}
      <div className="grid grid-cols-1 gap-6">
        <div className="rounded-sm border border-gray-700 bg-gray-800 p-6 shadow-default">
          <h3 className="text-lg font-semibold text-white mb-4">
            Dashboard in Entwicklung
          </h3>
          <p className="text-gray-400">
            Weitere Features werden in Kürze hinzugefügt...
          </p>
        </div>
      </div>
    </div>
  );
}
