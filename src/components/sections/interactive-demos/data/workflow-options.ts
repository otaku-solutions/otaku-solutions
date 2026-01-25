/**
 * Workflow Options Data
 */

import { Phone, Mail, Database, Users, MessageSquare } from "lucide-react";
import type { DemoOption } from "../types";

export const workflowOptions: DemoOption[] = [
  {
    id: "voice-agent",
    name: "Voice Agent",
    description: "Inbound calls, lead qualification & routing",
    icon: Phone,
    featured: true,
  },
  {
    id: "email-automation",
    name: "Email Automation",
    description: "Process emails & auto-respond",
    icon: Mail,
  },
  {
    id: "data-pipeline",
    name: "Data Pipeline",
    description: "ETL & scheduled processing",
    icon: Database,
  },
  {
    id: "lead-qualifier",
    name: "Lead Qualifier",
    description: "AI scoring & CRM routing",
    icon: Users,
  },
  {
    id: "customer-support",
    name: "Support Bot",
    description: "Ticket analysis & AI response",
    icon: MessageSquare,
  },
];
