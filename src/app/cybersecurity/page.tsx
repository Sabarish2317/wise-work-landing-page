import type { Metadata } from "next";
import { CybersecurityPage } from "@/components/pages/CybersecurityPage";

export const metadata: Metadata = {
  title: "Cybersecurity Services",
  description: "Managed SOC, incident response, penetration testing and threat research from Wise Work.",
};

export default function Page() {
  return <CybersecurityPage />;
}
