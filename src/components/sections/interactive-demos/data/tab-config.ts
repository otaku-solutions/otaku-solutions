/**
 * Tab Configuration
 */

import { GitBranch, BarChart3, Bot, Phone, Settings } from "lucide-react";
import type { TabConfig } from "../types";

export const tabConfig: readonly TabConfig[] = [
  { id: "workflows", label: "Workflows", icon: GitBranch },
  { id: "dashboards", label: "Dashboards", icon: BarChart3 },
  { id: "agents", label: "Agents", icon: Bot },
  { id: "voice", label: "Voice AI", icon: Phone },
  { id: "admin", label: "Admin", icon: Settings },
] as const;
