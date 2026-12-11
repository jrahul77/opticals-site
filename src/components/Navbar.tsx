"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FDF6EC]/95 backdrop-blur-md border-b border-[#E6D5C1]">
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#4A6B53] text-[#FDF6EC] text-xs py-2.5 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <span className="inline-flex items-center gap-2 font-medium tracking-wide text-[#FDF6EC]/95">
              <span className="w-1.5 h-1.5 rounded-full bg-[#F6E7D4] shrink-0" />
              {cms.announcement_bar}
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-semibold text-[#FFFDF9] underline decoration-[#F6E7D4]/60 underline-offset-4 hover:text-[#F6E7D4] transition-colors"
            >
              Inquire Now &rarr;
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3.5 group">
          <span className="relative w-10 h-11 rounded-t-full rounded-b-lg bg-[#2D1B14] text-[#FDF6EC] border border-[#2D1B14] flex items-center justify-center shadow-sm transition-colors duration-300 group-hover:bg-[#D95D39] group-hover:border-[#D95D39]">
            <span className="font-display text-xs font-bold tracking-tight">
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#D95D39] ring-2 ring-[#FDF6EC] group-hover:bg-[#4A6B53] transition-colors" />
          </span>
          <div className="leading-tight">
            <div className="font-display font-bold text-[#2D1B14] tracking-[-0.02em] text-xl">
              {cms.logo_text || cms.site_name}
            </div>
            <div className="text-[11px] text-[#6B4F43] hidden sm:block max-w-[230px] truncate tracking-wide">
              {cms.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1.5">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-full text-[13px] transition-colors ${
                  active
                    ? "bg-[#F6E7D4] text-[#2D1B14] font-semibold border border-[#E6D5C1]"
                    : "text-[#6B4F43] hover:text-[#2D1B14] hover:bg-[#F6E7D4]/60 font-medium border border-transparent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2.5">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide px-3 py-1.5 rounded-full border border-[#E6D5C1] bg-[#FFFDF9] text-[#2D1B14]"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                connected ? "bg-[#4A6B53] animate-pulse" : "bg-[#B89F8D]"
              }`}
            />
            {connected ? "ERP Live" : "ERP Preview"}
          </span>

          <a
            href="https://opticals.themestacker.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#6B4F43] hover:text-[#2D1B14] px-3.5 py-2 rounded-full border border-[#E6D5C1] bg-[#FFFDF9] hover:border-[#2D1B14] transition-colors"
          >
            ERP Admin <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className="px-5 py-2.5 rounded-full bg-[#D95D39] text-[#FFFDF9] text-xs font-semibold tracking-wide hover:bg-[#BF4B2A] shadow-sm shadow-[#D95D39]/20 transition-colors"
          >
            {cms.hero_cta_text || "Contact Us"}
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 rounded-full border border-[#E6D5C1] bg-[#FFFDF9] flex items-center justify-center text-[#2D1B14] hover:border-[#2D1B14] transition-colors"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E6D5C1] bg-[#FDF6EC] px-5 py-6 space-y-4">
          <div className="flex flex-col space-y-1.5">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-2.5 rounded-full text-sm transition-colors ${
                    active
                      ? "bg-[#F6E7D4] text-[#2D1B14] font-semibold border border-[#E6D5C1]"
                      : "text-[#6B4F43] hover:bg-[#F6E7D4]/60 hover:text-[#2D1B14]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-4 border-t border-[#E6D5C1] flex flex-col gap-2.5">
            <a
              href="https://opticals.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-5 py-2.5 rounded-full text-xs font-semibold border border-[#E6D5C1] bg-[#FFFDF9] text-[#2D1B14] hover:border-[#2D1B14] transition-colors"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href={cms.hero_cta_link || "/contact"}
              onClick={() => setOpen(false)}
              className="w-full text-center px-5 py-3 rounded-full bg-[#D95D39] text-[#FFFDF9] text-xs font-semibold hover:bg-[#BF4B2A] transition-colors"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
