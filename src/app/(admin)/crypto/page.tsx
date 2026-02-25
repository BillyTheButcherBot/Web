import type { Metadata } from "next";
import CryptoSection from "@/components/dashboard/CryptoSection";

export const metadata: Metadata = {
  title: "Crypto | Billy Dashboard",
  description: "Bitcoin & Crypto Analysen",
};

export default function CryptoPage() {
  return (
    <div className="grid grid-cols-12 gap-4 md:gap-6">
      <div className="col-span-12">
        <CryptoSection />
      </div>
    </div>
  );
}
