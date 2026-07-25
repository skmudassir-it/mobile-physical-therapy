import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services — FlexCare Mobile PT",
  description:
    "Explore our full range of mobile physical therapy services including orthopedic rehab, sports injury treatment, geriatric care, neurological therapy, and more — delivered to your door.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
