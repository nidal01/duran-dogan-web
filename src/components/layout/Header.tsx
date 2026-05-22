"use client";

import { brandLogo, navLinks, type NavLinkItem } from "@/lib/nav";
import { siteUrl } from "@/lib/site-links";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export const MENU_CHECKBOX_ID = "dd-mobile-menu-toggle";
const MOBILE_OVERLAY_ID = "dd-mobile-overlay";
const MOBILE_NAV_ID = "dd-mobile-nav";

export function syncMobileMenuState() {
  const input = document.getElementById(MENU_CHECKBOX_ID) as HTMLInputElement | null;
  const open = Boolean(input?.checked);
  document.body.classList.toggle("dd-menu-open", open);
  document.body.style.overflow = open ? "hidden" : "";
}

export function closeMobileMenu() {
  const el = document.getElementById(MENU_CHECKBOX_ID) as HTMLInputElement | null;
  if (el) el.checked = false;
  document.body.classList.remove("dd-menu-open");
  document.body.style.overflow = "";
  el?.dispatchEvent(new Event("change", { bubbles: true }));
}

function isExternal(href: string) {
  return href.startsWith("http") || href.startsWith("//");
}

function NavAnchor({
  href,
  className,
  children,
  onClick,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  if (href === "#") {
    return (
      <span className={className} role="presentation">
        {children}
      </span>
    );
  }

  if (isExternal(href)) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

function DesktopNavItem({ item }: { item: NavLinkItem }) {
  if (!item.children?.length) {
    return (
      <NavAnchor
        href={item.href}
        className="text-[13px] font-semibold tracking-wide text-white/90 transition hover:text-white xl:text-sm xl:font-bold"
      >
        {item.label}
      </NavAnchor>
    );
  }

  return (
    <div className="group relative z-10 hover:z-[210]">
      <div className="flex items-center gap-1 text-[13px] font-semibold tracking-wide text-white/90 xl:text-sm xl:font-bold">
        {item.href !== "#" ? (
          <NavAnchor href={item.href} className="hover:text-white">
            {item.label}
          </NavAnchor>
        ) : (
          <span>{item.label}</span>
        )}
        <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-60" />
      </div>
      <div className="pointer-events-none absolute top-full left-0 z-[210] min-w-[260px] pt-2 opacity-0 transition group-hover:pointer-events-auto group-hover:opacity-100">
        <ul className="rounded-lg border border-white/15 bg-[#0B0D26] py-2 shadow-2xl">
          {item.children.map((child) => (
            <li key={child.href}>
              <NavAnchor
                href={child.href}
                className="block px-4 py-2.5 text-sm font-semibold text-white/85 hover:bg-white/5 hover:text-white"
              >
                {child.label}
              </NavAnchor>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const mobileLinkClass =
  "dd-mobile-link -mx-2 block rounded-lg px-3 py-3 text-sm font-semibold text-white transition-colors duration-150 active:bg-white/25";

const mobileSubLinkClass =
  "dd-mobile-link -mx-1 block rounded-md px-3 py-2.5 text-sm text-white/85 transition-colors duration-150 active:bg-white/20 active:text-white";

function MobileNavItem({ item }: { item: NavLinkItem }) {
  const hasChildren = Boolean(item.children?.length);

  if (!hasChildren) {
    return (
      <div className="border-b border-white/10">
        <a href={item.href} className={cn(mobileLinkClass, "py-4")} data-dd-mobile-link>
          {item.label}
        </a>
      </div>
    );
  }

  return (
    <details className="dd-mobile-details group border-b border-white/10">
      <summary className="dd-mobile-link flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
        <span>{item.label}</span>
        <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <ul className="space-y-0.5 border-l-2 border-white/25 pb-3 pl-3">
        {item.children!.map((child) => (
          <li key={child.href}>
            <a href={child.href} className={mobileSubLinkClass} data-dd-mobile-link>
              {child.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const checkboxId = MENU_CHECKBOX_ID;

  const handleMenuChange = useCallback(() => {
    syncMobileMenuState();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const input = document.getElementById(checkboxId) as HTMLInputElement | null;
    if (!input) return;
    input.addEventListener("change", handleMenuChange);
    return () => input.removeEventListener("change", handleMenuChange);
  }, [checkboxId, handleMenuChange]);

  useEffect(() => {
    closeMobileMenu();
  }, [pathname]);

  const logoHref = "/";

  return (
    <>
      <input
        type="checkbox"
        id={checkboxId}
        className="peer/ddmenu pointer-events-none fixed -left-[9999px] h-px w-px opacity-0"
        aria-hidden="true"
        tabIndex={-1}
        onChange={handleMenuChange}
      />

      <header
        id="dd-header"
        className={cn(
          "fixed top-0 right-0 left-0 z-[500] bg-[#882731] shadow-md transition-shadow",
          "peer-checked/ddmenu:z-[620]",
          scrolled && "shadow-lg"
        )}
      >
        <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-3 px-4 sm:h-16 sm:px-6 lg:px-10">
          <Link
            href={logoHref}
            className="relative z-[501] shrink-0 touch-manipulation"
            onClick={closeMobileMenu}
          >
            <Image
              src={brandLogo.src}
              alt={brandLogo.alt}
              width={140}
              height={56}
              className="h-9 w-auto sm:h-10"
              priority
              unoptimized
            />
          </Link>

          <nav className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-x-4 xl:flex">
            {navLinks.map((link) => (
              <DesktopNavItem key={link.label} item={link} />
            ))}
          </nav>

          <a
            href={siteUrl("contact")}
            className="relative z-[501] hidden shrink-0 rounded-full border border-white/40 px-5 py-2 text-sm font-bold text-white xl:inline-flex"
          >
            Teklif Alın
          </a>

          <label
            htmlFor={checkboxId}
            className="dd-menu-toggle relative z-[502] ml-auto flex h-12 w-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-lg bg-white/10 text-white active:bg-white/25 xl:hidden"
            aria-label="Menüyü aç / kapat"
          >
            <Menu size={22} strokeWidth={2.5} className="dd-menu-icon-open" aria-hidden />
            <X size={22} strokeWidth={2.5} className="dd-menu-icon-close" aria-hidden />
          </label>
        </div>
      </header>

      <div
        id={MOBILE_OVERLAY_ID}
        className={cn(
          "fixed inset-0 z-[600] flex flex-col transition-opacity duration-200 xl:hidden"
        )}
        aria-hidden
      >
        <label
          htmlFor={checkboxId}
          className="absolute inset-0 z-0 cursor-pointer bg-black/50 touch-manipulation"
          aria-label="Menüyü kapat"
        />

        <div className="relative z-[10] flex min-h-0 flex-1 flex-col">
          <div className="flex h-14 shrink-0 items-center justify-end gap-2 bg-[#882731] px-4 sm:h-16 sm:px-6">
            <button
              type="button"
              className="flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-lg bg-white/15 text-white transition-colors active:bg-white/30"
              aria-label="Menüyü kapat"
              onClick={closeMobileMenu}
            >
              <X size={22} strokeWidth={2.5} />
            </button>
          </div>

          <nav
            id={MOBILE_NAV_ID}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#882731] px-5 pb-6"
            aria-label="Ana menü"
          >
            {navLinks.map((link) => (
              <MobileNavItem key={link.label} item={link} />
            ))}
            <a
              href={siteUrl("contact")}
              className="dd-mobile-cta mt-4 block touch-manipulation rounded-lg bg-white py-3.5 text-center text-sm font-bold text-[#882731] transition-transform active:scale-[0.98] active:bg-white/90"
              data-dd-mobile-link
            >
              Teklif Alın
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}
