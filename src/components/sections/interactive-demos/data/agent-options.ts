/**
 * Agent Options Data
 */

import { Bot, Search, Code, Headphones } from "lucide-react";
import type { DemoOption } from "../types";

export const agentOptions: DemoOption[] = [
  {
    id: "general",
    name: "General",
    description: "Multi-agent workspace with all specialists",
    icon: Bot,
    featured: true,
  },
  {
    id: "research-project",
    name: "Research Team",
    description: "Research & analysis agents",
    icon: Search,
  },
  {
    id: "code-review",
    name: "Dev Team",
    description: "Code review & technical agents",
    icon: Code,
  },
  {
    id: "content-hub",
    name: "Content Team",
    description: "Writing & content creation agents",
    icon: Headphones,
  },
];
