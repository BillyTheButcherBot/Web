import type { Metadata } from "next";
import CryptoSection from "@/components/dashboard/CryptoSection";
import TasksSection from "@/components/dashboard/TasksSection";
import SystemMetricsSection from "@/components/dashboard/SystemMetricsSection";
import QuickActionsSection from "@/components/dashboard/QuickActionsSection";
import UpdatesSecuritySection from "@/components/dashboard/UpdatesSecuritySection";

export const metadata: Metadata = {
  title: "Billy Dashboard",
  description: "Personal Dashboard für Marlon & Billy",
};

export default function Home() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      {/* Quick Actions - Full Width */}
      <div className="col-span-12">
        <QuickActionsSection />
      </div>

      {/* System Metrics */}
      <div className="col-span-12 md:col-span-6 xl:col-span-4">
        <SystemMetricsSection />
      </div>

      {/* Tasks */}
      <div className="col-span-12 md:col-span-6 xl:col-span-4">
        <TasksSection />
      </div>

      {/* Updates & Security */}
      <div className="col-span-12 md:col-span-6 xl:col-span-4">
        <UpdatesSecuritySection />
      </div>

      {/* Crypto Section - Full Width */}
      <div className="col-span-12 xl:col-span-6">
        <CryptoSection />
      </div>

      {/* Placeholder for future content */}
      <div className="col-span-12 xl:col-span-6">
        <div className="rounded-sm border border-stroke bg-gray-100 p-6 shadow-default dark:border-strokedark dark:bg-gray-800">
          <h3 className="text-lg font-semibold text-black dark:text-white mb-4">
            Coming Soon
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Weitere Features werden in Kürze hinzugefügt...
          </p>
        </div>
      </div>
    </div>
  );
}
