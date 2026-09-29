"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ABOUT, BOOK_CALL_URL, NAV_GROUPS, type NavItem } from "./nav-data";

type Tone = "ink" | "cream";

/**
 * Site header (Figma "Nav" 321:7049 + "Mobile menu" 315:7037).
 * - ≥1180px: full nav with dropdowns, sitting over the top of the hero.
 * - 640–1179px: logo · Book a call · menu button, over the hero.
 * - <640px: fixed bar (cream, or ink on dark heroes) + full-screen menu.
 * `tone="cream"` is for pages whose hero is dark (the homepage).
 */
export function SiteHeader({ tone = "ink" }: { tone?: Tone }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const onDark = tone === "cream";

  return (
    <>
      {/* Tablet + desktop: over the hero */}
      <header
        className={`absolute inset-x-0 top-0 z-40 hidden pt-7 sm:block nav:pt-9 ${
          onDark ? "text-cream" : "text-ink"
        }`}
      >
        <div className="container-site flex items-center justify-between">
          <Logo />
          <DesktopNav onDark={onDark} />
          <CompactActions onDark={onDark} onMenu={() => setMenuOpen(true)} className="nav:hidden" />
        </div>
      </header>

      {/* Phone: fixed bar */}
      <div
        className={`fixed inset-x-0 top-0 z-40 border-b px-6 py-2.5 sm:hidden ${
          onDark
            ? "border-[rgb(184_168_224/0.25)] bg-ink text-cream"
            : "border-rule bg-cream text-ink"
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <CompactActions onDark={onDark} onMenu={() => setMenuOpen(true)} phone />
        </div>
      </div>
      <div aria-hidden className="h-[65px] sm:hidden" />

      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </>
  );
}

function Logo() {
  return (
    <Link
      href="/"
      className="font-serif text-h4 font-semibold whitespace-nowrap"
      aria-label="Otaku Solutions, home"
    >
      Otaku Solutions
    </Link>
  );
}

function DesktopNav({ onDark }: { onDark: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const linkLine = onDark ? "decoration-cream" : "decoration-rust";

  return (
    <nav ref={navRef} aria-label="Main" className="hidden items-center gap-9 nav:flex">
      {NAV_GROUPS.map((group) => {
        const isOpen = open === group.label;
        const id = `nav-${group.label.toLowerCase().replace(/\s+/g, "-")}`;
        return (
          <div
            key={group.label}
            className="relative"
            onMouseEnter={() => setOpen(group.label)}
            onMouseLeave={() => setOpen((cur) => (cur === group.label ? null : cur))}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={id}
              onClick={() => setOpen(isOpen ? null : group.label)}
              className={`text-nav font-medium whitespace-nowrap underline-offset-8 hover:underline hover:decoration-2 ${linkLine} ${
                isOpen ? "underline decoration-2" : ""
              }`}
            >
              {group.label} ▾
            </button>
            {isOpen && (
              <div id={id} className="absolute top-full left-0 z-50 pt-3">
                <Dropdown heading={group.heading} items={group.items} onPick={() => setOpen(null)} />
              </div>
            )}
          </div>
        );
      })}
      <Link
        href={ABOUT.href}
        className={`text-nav font-medium underline-offset-8 hover:underline hover:decoration-2 ${linkLine}`}
      >
        {ABOUT.label}
      </Link>
      <a
        href={BOOK_CALL_URL}
        target="_blank"
        rel="noopener"
        className={`rounded-button border-[1.5px] px-[22px] py-3 text-label font-bold transition duration-150 ease-out ${
          onDark
            ? "border-cream text-cream hover:bg-cream hover:text-ink"
            : "border-rust text-rust hover:bg-rust hover:text-cream"
        }`}
      >
        Book a free call
      </a>
    </nav>
  );
}

function Dropdown({
  heading,
  items,
  onPick,
}: {
  heading: string;
  items: NavItem[];
  onPick: () => void;
}) {
  return (
    <div className="flex flex-col items-start gap-1 rounded-[10px] border-[1.5px] border-ink bg-paper px-[18px] py-3.5 whitespace-nowrap text-ink shadow-ink">
      <p className="text-label-xxs font-bold text-burnt-orange">{heading}</p>
      {items.map((item) => (
        <ItemLink key={item.label} item={item} onClick={onPick} className="group flex flex-col gap-0.5 py-2">
          <span className="text-[16px] leading-[1.4] font-semibold group-hover:text-rust">{item.label}</span>
          {item.note && <span className="text-body-xs text-ink-soft">{item.note}</span>}
        </ItemLink>
      ))}
    </div>
  );
}

function ItemLink({
  item,
  className,
  onClick,
  children,
}: {
  item: NavItem;
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function CompactActions({
  onDark,
  onMenu,
  phone = false,
  className = "",
}: {
  onDark: boolean;
  onMenu: () => void;
  phone?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a
        href={BOOK_CALL_URL}
        target="_blank"
        rel="noopener"
        className={`flex items-center rounded-button border-[1.5px] p-3 text-label-xs font-bold whitespace-nowrap ${
          phone ? "min-h-10" : "min-h-12"
        } ${onDark ? "border-cream text-cream" : "border-rust text-rust"}`}
      >
        Book a call
      </a>
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="flex size-11 flex-col items-center justify-center gap-1.5"
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className={`h-[2.5px] w-[22px] rounded-[2px] ${onDark ? "bg-cream" : "bg-ink"}`} />
        ))}
      </button>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const row = "flex min-h-[60px] w-full items-center justify-between text-left text-label-l font-bold";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-cream px-page pt-4 pb-8 text-ink"
    >
      <div className="flex min-h-[60px] items-center justify-between">
        <Link href="/" onClick={onClose} className="font-serif text-h4 font-semibold">
          Otaku Solutions
        </Link>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu" className="size-11">
          <img src="/site/icons/close.svg" alt="" width={44} height={44} />
        </button>
      </div>

      <nav aria-label="Main" className="pt-2">
        <ul>
          <li className="border-b border-rule">
            <Link href="/services" onClick={onClose} className={row}>
              Work With Us
            </Link>
          </li>
          {NAV_GROUPS.slice(1).map((group) => {
            const isOpen = openGroup === group.label;
            const id = `menu-${group.label.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <li key={group.label} className="border-b border-rule">
                <button
                  type="button"
                  className={row}
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpenGroup(isOpen ? null : group.label)}
                >
                  {group.label}
                  <img
                    src={isOpen ? "/site/icons/chevron-up.svg" : "/site/icons/chevron-down.svg"}
                    alt=""
                    width={14}
                    height={7}
                    className="h-[7px] w-[14px]"
                  />
                </button>
                {isOpen && (
                  <ul id={id} className="pb-3 pl-4">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <ItemLink item={item} onClick={onClose} className="flex min-h-11 items-center text-body">
                          {item.label}
                        </ItemLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          <li className="border-b border-rule">
            <Link href={ABOUT.href} onClick={onClose} className={row}>
              About
            </Link>
          </li>
        </ul>
      </nav>

      <div className="flex-1" />
      <a
        href={BOOK_CALL_URL}
        target="_blank"
        rel="noopener"
        className="mt-8 flex min-h-[52px] w-full items-center justify-center rounded-button bg-rust py-3.5 text-label-m font-bold text-cream"
      >
        Book a free call →
      </a>
      <p className="mt-2.5 text-center text-body-xs text-muted">Free, 20–30 minutes.</p>
    </div>
  );
}
