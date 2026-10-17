"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, type NavItem } from "@/data/site";

function isActive(item: NavItem, pathname: string) {
  if (item.children) return item.children.some((c) => c.href === pathname);
  return item.href === pathname;
}

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // Menu is open only for the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-night/95 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur" : "bg-black/60"
      }`}
    >
      <div className="container-site flex h-[76px] items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label="Matra Bali home">
          <Image src="/images/logo-green.png" alt="Matra" width={320} height={252} className="h-[52px] w-auto" preload />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 text-[16px] text-white xl:gap-8">
            {nav.map((item) => (
              <li key={item.label} className="relative">
                {item.children ? (
                  <Dropdown item={item} pathname={pathname} />
                ) : (
                  <NavLink item={item} active={isActive(item, pathname)} />
                )}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 flex size-11 items-center justify-center text-white lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpenOn(open ? null : pathname)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.8" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav aria-label="Mobile" className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-white/10 lg:hidden">
          <ul className="container-site py-2 text-[16px] text-white">
            {nav.flatMap((item) => (item.children ? item.children : [item])).map((item) => (
              <li key={item.label}>
                <NavLink item={item} active={item.href === pathname} mobile />
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Dropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  // Same trick as the mobile menu: open only on the path it was opened on,
  // so a route change always closes it (focus lingering on the clicked link won't).
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  return (
    <div
      onMouseEnter={() => setOpenOn(pathname)}
      onMouseLeave={close}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          e.currentTarget.querySelector("button")?.focus();
        }
      }}
    >
      <button
        type="button"
        className={`flex items-center gap-1 py-6 transition-opacity hover:opacity-100 ${
          isActive(item, pathname) || open ? "opacity-100" : "opacity-80"
        }`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpenOn(open ? null : pathname)}
      >
        {item.label}
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden="true"
          className={`mt-px transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <ul
        className={`absolute top-full left-1/2 min-w-52 -translate-x-1/2 rounded-b bg-night py-2 shadow-lg transition ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {item.children?.map((child) => (
          <li key={child.href}>
            <Link
              href={child.href}
              onClick={(e) => {
                close();
                e.currentTarget.blur();
              }}
              className={`block px-5 py-2.5 hover:bg-white/5 hover:text-accent ${
                pathname === child.href ? "text-accent" : ""
              }`}
            >
              {child.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NavLink({ item, active, mobile }: { item: NavItem; active: boolean; mobile?: boolean }) {
  const cls = mobile
    ? `block border-b border-white/5 py-3 ${active ? "text-accent" : ""}`
    : `block py-6 transition-opacity hover:opacity-100 ${active ? "opacity-100" : "opacity-80"}`;
  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls}>
        {item.label}
      </a>
    );
  }
  return (
    <Link href={item.href} className={cls} aria-current={active ? "page" : undefined}>
      {item.label}
    </Link>
  );
}
