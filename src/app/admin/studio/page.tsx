"use client";

import { useMemo } from "react";
import { Studio } from "@prisma/studio-core/ui";
import { createPostgresAdapter } from "@prisma/studio-core/data/postgres-core";
import { createStudioBFFClient } from "@prisma/studio-core/data/bff";
import "@prisma/studio-core/ui/index.css";
import { AdminGuard } from "../components/admin-guard";

/**
 * Custom dark theme for Prisma Studio matching shadcn design system
 */
const customTheme = `
@layer base {
  :root {
    --background: 0 0% 3.9%;
    --foreground: 0 0% 98%;
    --card: 0 0% 3.9%;
    --card-foreground: 0 0% 98%;
    --popover: 0 0% 3.9%;
    --popover-foreground: 0 0% 98%;
    --primary: 0 0% 98%;
    --primary-foreground: 0 0% 9%;
    --secondary: 0 0% 14.9%;
    --secondary-foreground: 0 0% 98%;
    --muted: 0 0% 14.9%;
    --muted-foreground: 0 0% 63.9%;
    --accent: 0 0% 14.9%;
    --accent-foreground: 0 0% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 98%;
    --border: 0 0% 14.9%;
    --input: 0 0% 14.9%;
    --ring: 0 0% 83.1%;
    --radius: 0.5rem;
  }
}
`;

/**
 * Admin Prisma Studio page
 * Provides a database management interface for admin users
 * Studio is embedded within the sidebar layout
 */
export default function AdminStudioPage() {
  const adapter = useMemo(() => {
    const executor = createStudioBFFClient({
      url: "/api/admin/studio",
    });
    return createPostgresAdapter({ executor });
  }, []);

  return (
    <AdminGuard>
      <div className="bg-muted/50 min-h-[100vh] flex-1 rounded-xl overflow-hidden md:min-h-min">
        <Studio theme={customTheme} adapter={adapter} />
      </div>
    </AdminGuard>
  );
}
