import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({ cms, apiBaseUrl }: { cms: CmsContent; apiBaseUrl: string }) {
  return (
    <footer className="bg-[#FFFFFF] text-[#111214] border-t border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-3.5">
            <span className="relative w-10 h-10 rounded-full border border-[#111214] flex items-center justify-center text-[#111214]">
              <span className="absolute inset-[3px] rounded-full border border-[#E4E4E7]" />
              <span className="font-display font-bold text-xs relative z-10">
                {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
              </span>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#0284C7] ring-2 ring-white" />
            </span>
            <span className="font-display font-bold text-[#111214] text-xl tracking-[-0.02em]">
              {cms.site_name}
            </span>
          </div>
          <p className="text-sm text-[#52525B] leading-relaxed max-w-sm">
            {cms.footer_description || cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111214] border border-[#E4E4E7] hover:border-[#111214] rounded-full px-4 py-2 transition-colors"
          >
            Manage Content in Laravel CMS <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" />
          </a>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-5">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm text-[#52525B]">
            <li>
              <Link href="/" className="hover:text-[#111214] transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/#erp-showcase" className="hover:text-[#111214] transition-colors">
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-[#111214] transition-colors">
                About Studio
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#111214] transition-colors">
                Contact &amp; Appointments
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#0284C7] transition-colors"
              >
                ERP Admin Portal <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-5">
            Governance
          </h4>
          <ul className="space-y-3 text-sm text-[#52525B]">
            <li>
              <Link href="/privacy-policy" className="hover:text-[#111214] transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="hover:text-[#111214] transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#111214] transition-colors">
                Data &amp; Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#71717A] mb-5">
            Studio &amp; Lab Desk
          </h4>
          <ul className="space-y-3.5 text-sm text-[#52525B]">
            <li className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 text-[#0284C7] shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-[#111214] transition-colors break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-0.5 text-[#111214] shrink-0" />
              <span>{cms.contact_phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 text-[#111214] shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-4 h-4 mt-0.5 text-[#111214] shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#E4E4E7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <div>
            &copy; {new Date().getFullYear()} {cms.site_name}. Connected to Laravel Optical ERP Backend.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#111214] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#111214] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
