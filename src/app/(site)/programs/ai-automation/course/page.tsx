import { CoursePage, courseMetadata } from "@/components/site/program/course-page";

export const metadata = courseMetadata("ai-automation");

export default function Page() {
  return <CoursePage slug="ai-automation" />;
}
