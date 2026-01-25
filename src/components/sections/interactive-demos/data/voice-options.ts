/**
 * Voice AI Options Data
 */

import { Phone, Headphones, Briefcase, Code } from "lucide-react";
import type { DemoOption } from "../types";

export const voiceOptions: DemoOption[] = [
  {
    id: "customer-support",
    name: "Customer Support",
    description: "AI agent helping with product issues",
    icon: Headphones,
    featured: true,
  },
  {
    id: "sales-assistant",
    name: "Sales Assistant",
    description: "AI agent handling sales inquiries",
    icon: Briefcase,
  },
  {
    id: "appointment-booking",
    name: "Appointment Booking",
    description: "AI agent scheduling consultations",
    icon: Phone,
  },
  {
    id: "technical-support",
    name: "Technical Support",
    description: "AI agent resolving technical issues",
    icon: Code,
  },
];
