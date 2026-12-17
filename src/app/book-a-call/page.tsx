import type { Metadata } from "next";
import { BookingForm } from "@/components/pages/BookingForm";

export const metadata: Metadata = {
  title: "Book a call",
  description: "Get in touch with Wise Work to discuss your project.",
};

export default function BookACallPage() {
  return <BookingForm />;
}
