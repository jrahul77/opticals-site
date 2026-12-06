import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#21130D] text-[#FDF6EC] border-t border-[#3B241A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3.5">
            <span className="relative w-10 h-11 rounded-t-full rounded-b-lg bg-[#D95D39] text-[#FFFDF9] flex items-center justify-center shadow-sm">
              <span className="font-display font-bold text-xs">
                {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
              </span>
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#F6E7D4] ring-2 ring-[#21130D]" />
            </span>
            <span className="font-display font-bold text-[#FDF6EC] text-2xl tracking-[-0.02em]">
              {cms.site_name}
            </span>
          </div>
          <p className="text-sm text-[#D6C2B2] leading-relaxed max-w-sm">
            {cms.footer_description || cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FDF6EC] border border-[#4B3126] bg-[#2D1B14] hover:border-[#D95D39] hover:bg-[#D95D39] rounded-full px-4 py-2.5 transition-colors"
          >
            Manage Content in Laravel CMS <ArrowUpRight className="w-3.5 h-3.5 text-[#F6E7D4]" />
          </a>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#D95D39] mb-5">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm text-[#D6C2B2]">
            <li>
              <Link href="/" className="hover:text-[#FDF6EC] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-[#FDF6EC] transition-colors">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#FDF6EC] transition-colors">
                About Studio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FDF6EC] transition-colors">
                Contact &amp; Appointments
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F6E7D4] hover:text-[#D95D39] transition-colors"
              >
                ERP Admin Portal <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#D95D39] mb-5">
            Governance
          </h4>
          <ul className="space-y-3 text-sm text-[#D6C2B2]">
            <li>
              <Link href="/privacy-policy" className="hover:text-[#FDF6EC] transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-[#FDF6EC] transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FDF6EC] transition-colors">
                Data &amp; Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#D95D39] mb-5">
            Studio &amp; Lab Desk
          </h4>
          <ul className="space-y-3.5 text-sm text-[#D6C2B2]">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 text-[#D95D39] shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-[#FDF6EC] transition-colors break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-0.5 text-[#F6E7D4] shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-[#F6E7D4] shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 mt-0.5 text-[#F6E7D4] shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#3B241A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A88E7D]">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel Optical ERP Backend.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#FDF6EC] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#FDF6EC] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
