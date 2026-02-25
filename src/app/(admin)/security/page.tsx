import type { Metadata } from "next";
import UpdatesSecuritySection from "@/components/dashboard/UpdatesSecuritySection";

export const metadata: Metadata = {
  title: "Security | Billy Dashboard",
  description: "Updates & Security Status",
};

export default function SecurityPage() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12">
        <UpdatesSecuritySection />
      </div>
    </div>
  );
}
