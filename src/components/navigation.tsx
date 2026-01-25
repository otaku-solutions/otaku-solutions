"use client";

import { useRouter } from "next/navigation";
import MacOSMenuBar from "@/components/ui/mac-os-menu-bar";

interface NavLink {
  label: string;
  children?: Array<{ label: string; href: string }>;
}

const navLinks: NavLink[] = [
  {
    label: "Resources",
    children: [
      { label: "Tutorials", href: "/resources/tutorials" },
    ],
  },
];

export function Navigation() {
  const router = useRouter();
  
  const menus = navLinks.map((link: { label: string; children?: Array<{ label: string; href: string }> }) => ({
    label: link.label,
    items: link.children?.map((child: { label: string; href: string }) => ({
      label: child.label,
      action: child.href
    })) || []
  }));

  const handleMenuAction = (action: string) => {
    if (action.startsWith('/')) {
      router.push(action);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <MacOSMenuBar
        appName="Otaku Solutions"
        menus={menus}
        onMenuAction={handleMenuAction}
      />
    </header>
  );
}
