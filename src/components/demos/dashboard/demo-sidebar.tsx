"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { PanelLeftIcon, X } from "lucide-react";

import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const SIDEBAR_WIDTH = "16rem";
const SIDEBAR_WIDTH_ICON = "3rem";

type DemoSidebarContextProps = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const DemoSidebarContext = React.createContext<DemoSidebarContextProps | null>(null);

function useDemoSidebar() {
  const context = React.useContext(DemoSidebarContext);
  if (!context) {
    throw new Error("useDemoSidebar must be used within a DemoSidebarProvider.");
  }
  return context;
}

interface DemoSidebarProviderProps extends React.ComponentProps<"div"> {
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function DemoSidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: DemoSidebarProviderProps) {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);
  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;

  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }
    },
    [setOpenProp, open]
  );

  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<DemoSidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar]
  );

  return (
    <DemoSidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          data-slot="demo-sidebar-wrapper"
          style={
            {
              "--sidebar-width": SIDEBAR_WIDTH,
              "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
              ...style,
            } as React.CSSProperties
          }
          className={cn(
            "group/sidebar-wrapper flex min-h-0 w-full relative",
            className
          )}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </DemoSidebarContext.Provider>
  );
}

interface DemoSidebarProps extends React.ComponentProps<"div"> {
  side?: "left" | "right";
  collapsible?: "offcanvas" | "icon" | "none";
}

function DemoSidebar({
  side = "left",
  collapsible = "icon",
  className,
  children,
  ...props
}: DemoSidebarProps) {
  const { isMobile, state, openMobile, setOpenMobile } = useDemoSidebar();

  if (collapsible === "none") {
    return (
      <div
        data-slot="demo-sidebar"
        className={cn(
          "bg-sidebar text-sidebar-foreground flex h-full w-[var(--sidebar-width)] flex-col",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }

  // Mobile: Render inline sliding panel (contained within parent)
  if (isMobile) {
    return (
      <>
        {/* Backdrop overlay - contained within parent */}
        {openMobile && (
          <div
            className="absolute inset-0 bg-black/50 z-40 transition-opacity"
            onClick={() => setOpenMobile(false)}
          />
        )}

        {/* Sliding sidebar panel - contained within parent */}
        <div
          data-sidebar="sidebar"
          data-slot="demo-sidebar"
          data-mobile="true"
          className={cn(
            "absolute top-0 bottom-0 z-50 w-[18rem] bg-sidebar text-sidebar-foreground transition-transform duration-300 ease-in-out",
            side === "left" ? "left-0" : "right-0",
            side === "left"
              ? openMobile ? "translate-x-0" : "-translate-x-full"
              : openMobile ? "translate-x-0" : "translate-x-full",
            className
          )}
          {...props}
        >
          {/* Close button for mobile */}
          <button
            onClick={() => setOpenMobile(false)}
            className="absolute top-3 right-3 p-1.5 rounded-md hover:bg-sidebar-accent transition-colors z-10"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4 text-sidebar-foreground" />
          </button>

          <div className="flex h-full w-full flex-col overflow-y-auto">
            {children}
          </div>
        </div>
      </>
    );
  }

  // Desktop: Render inline sidebar
  return (
    <div
      className="group peer text-sidebar-foreground hidden md:block shrink-0"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-side={side}
      data-slot="demo-sidebar"
    >
      <div
        data-slot="demo-sidebar-container"
        className={cn(
          "h-full w-[var(--sidebar-width)] transition-[width] duration-200 ease-linear flex",
          "group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)]",
          "group-data-[collapsible=offcanvas]:w-0",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="demo-sidebar-inner"
          className="bg-sidebar flex h-full w-full flex-col border-r border-sidebar-border"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

function DemoSidebarTrigger({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { toggleSidebar } = useDemoSidebar();

  return (
    <Button
      data-sidebar="trigger"
      data-slot="demo-sidebar-trigger"
      variant="ghost"
      size="icon"
      className={cn("size-7", className)}
      onClick={(event) => {
        onClick?.(event);
        toggleSidebar();
      }}
      aria-label="Toggle Sidebar"
      {...props}
    >
      <PanelLeftIcon className="text-text-primary" />
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
}

function DemoSidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="demo-sidebar-inset"
      className={cn(
        "bg-background relative flex w-full flex-1 flex-col min-w-0",
        className
      )}
      {...props}
    />
  );
}

function DemoSidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="demo-sidebar-header"
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function DemoSidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="demo-sidebar-footer"
      data-sidebar="footer"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
}

function DemoSidebarSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="demo-sidebar-separator"
      data-sidebar="separator"
      className={cn("bg-sidebar-border mx-2 h-px w-auto", className)}
      {...props}
    />
  );
}

function DemoSidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="demo-sidebar-content"
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  );
}

function DemoSidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="demo-sidebar-group"
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
}

function DemoSidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="demo-sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "text-sidebar-foreground/70 flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium",
        "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
        className
      )}
      {...props}
    />
  );
}

function DemoSidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="demo-sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  );
}

function DemoSidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="demo-sidebar-menu"
      data-sidebar="menu"
      className={cn("flex w-full min-w-0 flex-col gap-1", className)}
      {...props}
    />
  );
}

function DemoSidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="demo-sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn("group/menu-item relative", className)}
      {...props}
    />
  );
}

const demoSidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface DemoSidebarMenuButtonProps
  extends React.ComponentProps<"button">,
    VariantProps<typeof demoSidebarMenuButtonVariants> {
  asChild?: boolean;
  isActive?: boolean;
  tooltip?: string | React.ComponentProps<typeof TooltipContent>;
}

function DemoSidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: DemoSidebarMenuButtonProps) {
  const Comp = asChild ? Slot : "button";
  const { isMobile, state } = useDemoSidebar();

  const button = (
    <Comp
      data-slot="demo-sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(demoSidebarMenuButtonVariants({ variant, size }), className)}
      {...props}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
      />
    </Tooltip>
  );
}

export {
  DemoSidebar,
  DemoSidebarContent,
  DemoSidebarFooter,
  DemoSidebarGroup,
  DemoSidebarGroupContent,
  DemoSidebarGroupLabel,
  DemoSidebarHeader,
  DemoSidebarInset,
  DemoSidebarMenu,
  DemoSidebarMenuButton,
  DemoSidebarMenuItem,
  DemoSidebarProvider,
  DemoSidebarSeparator,
  DemoSidebarTrigger,
  useDemoSidebar,
};
