import { CoursePage, courseMetadata } from "@/components/site/program/course-page";

export const metadata = courseMetadata("production-ready-agents");

export default function Page() {
  return <CoursePage slug="production-ready-agents" />;
}
