import type { Metadata } from "next";
import { HardwareServicesPage } from "@/components/pages/HardwareServicesPage";

export const metadata: Metadata = {
  title: "IT Hardware Services",
  description: "Hardware repair, maintenance, onsite support, asset management and laptop refurbishment from Wise Work.",
};

export default function Page() {
  return <HardwareServicesPage />;
}
