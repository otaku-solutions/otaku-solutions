"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ABOUT,
  BOOK_CALL_URL,
  NAV_GROUPS,
  PAID_CALL_URL,
  PARTNERS,
  type NavItem,
} from "./nav-data";

type Tone = "ink" | "cream";

/**
 * Book-a-call button: the free call everywhere, except on Services, where it books
 * through the paid checkout and drops "free" from its label.
 */
function BookCallLink({
  className,
  label,
  paidLabel = "Book a call",
  onClick,
}: {
  className: string;
  label: string;
  paidLabel?: string;
  onClick?: () => void;
}) {
  if (usePathname() === "/services") {
    return (
      <a
        href={PAID_CALL_URL}
        target="_blank"
        rel="noopener"
        className={className}
        onClick={onClick}
      >
        {paidLabel}
      </a>
    );
  }
  return (
    <Link href={BOOK_CALL_URL} className={className} onClick={onClick}>
      {label}
    </Link>
  );
}

/**
 * Site header (Figma "Nav" 321:7049 + "Mobile menu" 315:7037).
 * - ≥1180px: full nav with dropdowns, sitting over the top of the hero.
 * - 640–1179px: logo · Book a call · menu button, over the hero.
 * Phones use <PhoneBar>, rendered at page level so it can stick and stay on
 * top of every section. `tone="cream"` is for pages with a dark hero.
 */
export function SiteHeader({ tone = "ink" }: { tone?: Tone }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const onDark = tone === "cream";

  return (
    <>
      <header
        className={`nav:pt-9 absolute inset-x-0 top-0 z-40 hidden pt-7 sm:block ${
          onDark ? "text-cream" : "text-ink"
        }`}
      >
        <div className="container-site flex items-center justify-between">
          <Logo />
          <DesktopNav onDark={onDark} />
          <CompactActions onDark={onDark} onMenu={() => setMenuOpen(true)} className="nav:hidden" />
        </div>
      </header>
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </>
  );
}

/** Phone bar (Figma "Fixed header" 349:10402): sticks to the top once scrolled to. */
export function PhoneBar({ tone = "ink" }: { tone?: Tone }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const onDark = tone === "cream";

  return (
    <>
      <div
        className={`sticky top-0 z-50 border-b px-6 py-2.5 sm:hidden ${
          onDark
            ? "bg-ink text-cream border-[rgb(184_168_224/0.25)]"
            : "border-rule bg-cream text-ink"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <Logo small />
          <CompactActions onDark={onDark} onMenu={() => setMenuOpen(true)} phone />
        </div>
      </div>
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
    </>
  );
}

function Logo({ small = false }: { small?: boolean }) {
  return (
    <Link
      href="/"
      className={`font-serif font-semibold whitespace-nowrap ${small ? "text-[1.25rem] leading-[1.25]" : "text-h4"}`}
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
    <nav
      ref={navRef}
      aria-label="Main"
      className="nav:flex hidden items-center gap-6 min-[80rem]:gap-9"
    >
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
            {/* Always in the HTML, hidden until opened, so crawlers find every page
                the menu links to (otaku-7ej.10). */}
            <div id={id} hidden={!isOpen} className="absolute top-full left-0 z-50 pt-3">
              <Dropdown heading={group.heading} items={group.items} onPick={() => setOpen(null)} />
            </div>
          </div>
        );
      })}
      {[PARTNERS, ABOUT].map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`text-nav font-medium underline-offset-8 hover:underline hover:decoration-2 ${linkLine}`}
        >
          {l.label}
        </Link>
      ))}
      <BookCallLink
        label="Book a free call"
        className={`rounded-button text-label border-[1.5px] px-[22px] py-3 font-bold transition duration-150 ease-out ${
          onDark
            ? "border-cream text-cream hover:bg-cream hover:text-ink"
            : "border-rust text-rust hover:bg-rust hover:text-cream"
        }`}
      />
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
    <div className="border-ink bg-paper text-ink shadow-ink flex flex-col items-start gap-1 rounded-[10px] border-[1.5px] px-[18px] py-3.5 whitespace-nowrap">
      <p className="text-label-xxs text-burnt-orange font-bold">{heading}</p>
      {items.map((item) => (
        <ItemLink
          key={item.label}
          item={item}
          onClick={onPick}
          className="group flex flex-col gap-0.5 py-2"
        >
          <span className="group-hover:text-rust text-[16px] leading-[1.4] font-semibold">
            {item.label}
          </span>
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
      <BookCallLink
        label="Book a call"
        className={`rounded-button text-label-xs flex items-center border-[1.5px] p-3 font-bold whitespace-nowrap ${
          phone ? "min-h-10" : "min-h-12"
        } ${onDark ? "border-cream text-cream" : "border-rust text-rust"}`}
      />
      <button
        type="button"
        onClick={onMenu}
        aria-label="Open menu"
        aria-haspopup="dialog"
        className="flex size-11 flex-col items-center justify-center gap-1.5"
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-[2.5px] w-[22px] rounded-[2px] ${onDark ? "bg-cream" : "bg-ink"}`}
          />
        ))}
      </button>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const onServices = usePathname() === "/services";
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

  const row =
    "flex min-h-[60px] w-full items-center justify-between text-left text-label-l font-bold";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="bg-cream px-page text-ink fixed inset-0 z-50 flex flex-col overflow-y-auto pt-4 pb-8"
    >
      <div className="flex min-h-[60px] items-center justify-between">
        <Link href="/" onClick={onClose} className="text-h4 font-serif font-semibold">
          Otaku Solutions
        </Link>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="size-11"
        >
          <img src="/site/icons/close.svg" alt="" width={44} height={44} />
        </button>
      </div>

      <nav aria-label="Main" className="pt-2">
        <ul>
          <li className="border-rule border-b">
            <Link href="/services" onClick={onClose} className={row}>
              Work With Us
            </Link>
          </li>
          {NAV_GROUPS.slice(1).map((group) => {
            const isOpen = openGroup === group.label;
            const id = `menu-${group.label.toLowerCase().replace(/\s+/g, "-")}`;
            return (
              <li key={group.label} className="border-rule border-b">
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
                        <ItemLink
                          item={item}
                          onClick={onClose}
                          className="text-body flex min-h-11 items-center"
                        >
                          {item.label}
                        </ItemLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          {[PARTNERS, ABOUT].map((l) => (
            <li key={l.href} className="border-rule border-b">
              <Link href={l.href} onClick={onClose} className={row}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex-1" />
      <BookCallLink
        label="Book a free call →"
        paidLabel="Book a call →"
        onClick={onClose}
        className="rounded-button bg-rust text-label-m text-cream mt-8 flex min-h-[52px] w-full items-center justify-center py-3.5 font-bold"
      />
      {!onServices && (
        <p className="text-body-xs text-muted mt-2.5 text-center">Free, 30 minutes.</p>
      )}
    </div>,
    document.body
  );
}
