"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { cn } from "@/lib/utils";
import {
  ChevronDownIcon,
  ExternalLinkIcon,
  FileTextIcon,
  GlobeIcon,
} from "lucide-react";
import {
  createContext,
  useContext,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
} from "react";

type SourcesContextType = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
};

const SourcesContext = createContext<SourcesContextType | null>(null);

const useSources = () => {
  const context = useContext(SourcesContext);
  if (!context) {
    throw new Error("Sources components must be used within Sources");
  }
  return context;
};

export type SourcesProps = HTMLAttributes<HTMLDivElement>;

export const Sources = ({ className, children, ...props }: SourcesProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <SourcesContext.Provider value={{ isOpen, setIsOpen }}>
      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className={cn("not-prose w-full", className)}
        {...props}
      >
        {children}
      </Collapsible>
    </SourcesContext.Provider>
  );
};

export type SourcesTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  count?: number;
};

export const SourcesTrigger = ({
  className,
  count,
  children,
  ...props
}: SourcesTriggerProps) => {
  const { isOpen } = useSources();

  return (
    <CollapsibleTrigger
      className={cn(
        "group flex items-center gap-2 rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
        isOpen && "bg-muted text-foreground",
        className
      )}
      {...props}
    >
      <FileTextIcon className="size-4" />
      {children ?? (
        <span>
          {count !== undefined ? `${count} source${count !== 1 ? "s" : ""}` : "Sources"}
        </span>
      )}
      <ChevronDownIcon
        className={cn(
          "size-4 transition-transform",
          isOpen && "rotate-180"
        )}
      />
    </CollapsibleTrigger>
  );
};

export type SourcesContentProps = HTMLAttributes<HTMLDivElement>;

export const SourcesContent = ({
  className,
  children,
  ...props
}: SourcesContentProps) => (
  <CollapsibleContent
    className={cn(
      "data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=open]:slide-in-from-top-2 outline-none data-[state=closed]:animate-out data-[state=open]:animate-in",
      className
    )}
    {...props}
  >
    <div className="mt-2 flex flex-wrap gap-2">{children}</div>
  </CollapsibleContent>
);

export type SourceProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  favicon?: string;
};

export const Source = ({
  className,
  href,
  title,
  favicon,
  children,
  ...props
}: SourceProps) => {
  // Extract domain from URL for display
  const getDomain = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return domain.replace("www.", "");
    } catch {
      return url;
    }
  };

  const displayTitle = title || (href ? getDomain(href) : "Source");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex items-center gap-2 rounded-md border bg-muted/50 px-3 py-2 text-sm transition-colors hover:bg-muted hover:border-border",
        className
      )}
      {...props}
    >
      {favicon ? (
        <img
          src={favicon}
          alt=""
          className="size-4 rounded-sm object-contain"
        />
      ) : (
        <GlobeIcon className="size-4 text-muted-foreground" />
      )}
      <span className="max-w-[200px] truncate text-foreground">
        {children ?? displayTitle}
      </span>
      <ExternalLinkIcon className="size-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  );
};

// List variant for multiple sources
export type SourcesListProps = HTMLAttributes<HTMLDivElement>;

export const SourcesList = ({
  className,
  children,
  ...props
}: SourcesListProps) => (
  <div
    className={cn("not-prose space-y-1 rounded-md border p-2", className)}
    {...props}
  >
    {children}
  </div>
);

export type SourcesListItemProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  index?: number;
  favicon?: string;
};

export const SourcesListItem = ({
  className,
  href,
  title,
  index,
  favicon,
  children,
  ...props
}: SourcesListItemProps) => {
  const getDomain = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return domain.replace("www.", "");
    } catch {
      return url;
    }
  };

  const displayTitle = title || (href ? getDomain(href) : "Source");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex items-center gap-3 rounded-md px-2 py-1.5 text-sm transition-colors hover:bg-muted",
        className
      )}
      {...props}
    >
      {index !== undefined && (
        <span className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-primary/10 text-xs font-medium text-primary">
          {index}
        </span>
      )}
      {favicon ? (
        <img
          src={favicon}
          alt=""
          className="size-4 shrink-0 rounded-sm object-contain"
        />
      ) : (
        <GlobeIcon className="size-4 shrink-0 text-muted-foreground" />
      )}
      <span className="flex-1 truncate text-foreground">
        {children ?? displayTitle}
      </span>
      <ExternalLinkIcon className="size-3 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  );
};
