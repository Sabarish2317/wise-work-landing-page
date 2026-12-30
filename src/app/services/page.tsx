import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore AI and IT services, cybersecurity, and infrastructure and hardware support from Wise Work.",
};

export default function Page() {
  return <ServicesPage />;
}
