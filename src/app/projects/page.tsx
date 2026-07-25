import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Success Stories — FlexCare Mobile PT",
  description:
    "Read real patient success stories and case studies from FlexCare Mobile PT. See how our in-home physical therapy has helped patients recover and thrive.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
