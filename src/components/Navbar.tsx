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
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E4E4E7]">
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#F4F4F6] text-[#111214] border-b border-[#E4E4E7] text-xs py-2.5 px-4">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <span className="inline-flex items-center gap-2 font-medium tracking-wide text-[#52525B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
              {cms.announcement_bar}
            </span>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 font-semibold text-[#111214] underline decoration-[#111214]/30 underline-offset-4 hover:decoration-[#0284C7] hover:text-[#0284C7] transition-colors"
            >
              Inquire Now &rarr;
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3.5 group">
          <span className="relative w-10 h-10 rounded-full border border-[#111214] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#111214] group-hover:text-white">
            <span className="absolute inset-[3px] rounded-full border border-[#E4E4E7] group-hover:border-white/25 transition-colors" />
            <span className="font-display text-xs font-bold tracking-tight relative z-10">
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#0284C7] ring-2 ring-white" />
          </span>
          <div className="leading-tight">
            <div className="font-display font-bold text-[#111214] tracking-[-0.02em] text-lg">
              {cms.logo_text || cms.site_name}
            </div>
            <div className="text-[11px] text-[#71717A] hidden sm:block max-w-[230px] truncate tracking-wide">
              {cms.tagline}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[13px] tracking-[0.02em] transition-colors ${
                  active
                    ? "text-[#111214] font-semibold"
                    : "text-[#52525B] hover:text-[#111214] font-medium"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#111214] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <span
            title={
              connected
                ? `Connected live to Laravel ERP (${apiBaseUrl})`
                : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
            }
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wide px-3 py-1.5 rounded-full border border-[#E4E4E7] bg-[#F4F4F6]/80 text-[#111214]"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                connected ? "bg-[#0284C7] animate-pulse" : "bg-[#A1A1AA]"
              }`}
            />
            {connected ? "ERP Live" : "ERP Preview"}
          </span>

          <a
            href={apiBaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#111214] px-3 py-2 rounded-full border border-[#E4E4E7] hover:border-[#111214] transition-colors"
          >
            ERP Admin <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <Link
            href={cms.hero_cta_link || "/contact"}
            className="px-5 py-2.5 rounded-full bg-[#111214] text-white text-xs font-semibold tracking-wide hover:bg-[#0284C7] transition-colors"
          >
            {cms.hero_cta_text || "Contact Us"}
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          className="md:hidden w-10 h-10 rounded-full border border-[#E4E4E7] flex items-center justify-center text-[#111214] hover:border-[#111214] transition-colors"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#E4E4E7] bg-[#FFFFFF] px-5 py-6 space-y-4">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2.5 rounded-xl text-sm transition-colors ${
                    active
                      ? "bg-[#F4F4F6] text-[#111214] font-semibold"
                      : "text-[#52525B] hover:bg-[#F4F4F6] hover:text-[#111214]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          <div className="pt-4 border-t border-[#E4E4E7] flex flex-col gap-2.5">
            <a
              href={apiBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-5 py-2.5 rounded-full text-xs font-semibold border border-[#E4E4E7] text-[#111214] hover:border-[#111214] transition-colors"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href={cms.hero_cta_link || "/contact"}
              onClick={() => setOpen(false)}
              className="w-full text-center px-5 py-3 rounded-full bg-[#111214] text-white text-xs font-semibold hover:bg-[#0284C7] transition-colors"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
