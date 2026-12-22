"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";

function normalizePath(pathname: string) {
  const withoutBase = pathname.replace(/^\/transmission-specialties-demo/, "");
  if (!withoutBase || withoutBase === "/") {
    return "/";
  }
  return withoutBase.endsWith("/") ? withoutBase : `${withoutBase}/`;
}

export function Header() {
  const pathname = usePathname();
  const current = normalizePath(pathname);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="min-w-0 tap-target flex flex-col justify-center">
          <span className="font-heading text-sm font-bold leading-tight sm:text-base">
            {SITE.shortName}
          </span>
          <span className="text-[11px] uppercase tracking-[0.16em] text-slate-300">
            Auto Repair · Sanford, FL
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => {
            const active = current === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`tap-target inline-flex items-center rounded-md px-3 text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-200 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${SITE.phoneTel}`}
            className="tap-target hidden items-center rounded-md bg-cta px-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover sm:inline-flex"
          >
            {SITE.phoneDisplay}
          </a>
          <a
            href={`tel:${SITE.phoneTel}`}
            className="tap-target inline-flex items-center rounded-md bg-cta px-3 text-sm font-semibold text-white transition-colors hover:bg-cta-hover sm:hidden"
          >
            Call
          </a>
          <button
            type="button"
            className="tap-target inline-flex items-center justify-center rounded-md border border-white/20 px-3 text-sm font-semibold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-slate px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="tap-target flex items-center rounded-md px-3 text-base font-medium text-white hover:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
