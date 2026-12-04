import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Database } from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111214]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Gallery-White Editorial Lookbook Hero */}
        <section className="relative overflow-hidden bg-[#FFFFFF] pt-16 pb-20 lg:pt-24 lg:pb-28">
          {/* Concentric Optical Lens Outline SVG Motif */}
          <svg
            aria-hidden="true"
            viewBox="0 0 680 680"
            fill="none"
            className="pointer-events-none select-none absolute -right-28 top-1/2 -translate-y-1/2 w-[520px] h-[520px] lg:w-[680px] lg:h-[680px] opacity-90"
          >
            <circle cx="340" cy="340" r="310" stroke="#E4E4E7" strokeWidth="1" />
            <circle cx="340" cy="340" r="245" stroke="#E4E4E7" strokeWidth="1" />
            <circle
              cx="340"
              cy="340"
              r="180"
              stroke="#111214"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            <circle
              cx="340"
              cy="340"
              r="112"
              stroke="#0284C7"
              strokeOpacity="0.28"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <line
              x1="340"
              y1="20"
              x2="340"
              y2="660"
              stroke="#E4E4E7"
              strokeWidth="1"
              strokeDasharray="2 8"
            />
            <line
              x1="20"
              y1="340"
              x2="660"
              y2="340"
              stroke="#E4E4E7"
              strokeWidth="1"
              strokeDasharray="2 8"
            />
            <circle cx="340" cy="340" r="4" fill="#0284C7" />
          </svg>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-4xl space-y-7">
              {cms.hero_badge && (
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-[#F4F4F6]/80 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                  {cms.hero_badge}
                </div>
              )}

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold text-[#111214] tracking-[-0.035em] leading-[1.04]">
                {cms.hero_title}
              </h1>

              <p className="text-base sm:text-lg text-[#52525B] max-w-2xl leading-relaxed">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#111214] text-white text-sm font-semibold tracking-wide hover:bg-[#0284C7] transition-colors"
                >
                  {cms.hero_cta_text || "Get Started"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#111214] text-[#111214] text-sm font-semibold tracking-wide hover:bg-[#111214] hover:text-white transition-colors"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs text-[#71717A]">
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border border-[#E4E4E7] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-[#0284C7]" />
                  </span>
                  Powered by Laravel ERP Backend
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border border-[#E4E4E7] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-[#0284C7]" />
                  </span>
                  Admin-Editable CMS
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full border border-[#E4E4E7] flex items-center justify-center">
                    <Check className="w-2.5 h-2.5 text-[#0284C7]" />
                  </span>
                  Real-Time Contact Inbox Sync
                </span>
              </div>
            </div>

            {/* Studio-Gray Optical Studio Telemetry Strip */}
            <div className="mt-14 lg:mt-16 rounded-[2rem] bg-[#F4F4F6] border border-[#E4E4E7] p-6 sm:p-8 lg:p-10 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E4E4E7]">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full opacity-60 ${
                        connected ? "bg-[#0284C7] animate-ping" : "bg-[#A1A1AA]"
                      }`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                        connected ? "bg-[#0284C7]" : "bg-[#A1A1AA]"
                      }`}
                    />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#71717A]">
                      Optical Studio Telemetry
                    </div>
                    <div className="font-display text-base font-semibold text-[#111214]">
                      {cms.site_name} &middot; {connected ? "Live API" : "Ready"}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs text-[#71717A] hidden md:inline">
                    Update homepage copy in Laravel Admin &rarr; Website CMS
                  </span>
                  <a
                    href={`${apiBaseUrl}/website-cms`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E4E4E7] hover:border-[#111214] text-xs font-semibold text-[#111214] transition-colors"
                  >
                    Edit CMS <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" />
                  </a>
                </div>
              </div>

              {cms.hero_image_url ? (
                <div className="overflow-hidden rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF]">
                  <img
                    src={cms.hero_image_url}
                    alt={cms.site_name}
                    className="w-full h-56 sm:h-72 object-cover"
                  />
                </div>
              ) : null}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-8 h-8 rounded-full border border-[#E4E4E7] flex items-center justify-center font-mono text-[11px] font-semibold text-[#71717A]">
                        0{idx + 1}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    </div>
                    <div>
                      <div className="font-display text-3xl sm:text-4xl font-semibold text-[#111214] tracking-[-0.03em]">
                        {st.value}
                        <span className="text-[#0284C7]">{st.suffix || ""}</span>
                      </div>
                      <div className="text-xs font-medium text-[#52525B] mt-1.5">
                        {st.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid (2-Column Editorial Gallery) */}
        <section className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#E4E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                  Integrated Optical Modules
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#111214] tracking-[-0.03em] leading-[1.08]">
                  {cms.features_section_title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#52525B] max-w-md leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className="group rounded-3xl border border-[#E4E4E7] bg-[#FFFFFF] p-7 sm:p-8 hover:border-[#111214] transition-colors duration-300 flex flex-col justify-between gap-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="relative w-12 h-12 rounded-full border border-[#111214] flex items-center justify-center font-display text-sm font-semibold text-[#111214] group-hover:bg-[#111214] group-hover:text-white transition-colors duration-300 shrink-0">
                      <span className="absolute inset-[3px] rounded-full border border-[#E4E4E7] group-hover:border-white/25 transition-colors" />
                      <span className="relative z-10">0{idx + 1}</span>
                    </span>
                    {feat.badge && (
                      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full border border-[#E4E4E7] bg-[#F4F4F6] text-[#111214] group-hover:border-[#0284C7]/40 group-hover:text-[#0284C7] transition-colors">
                        {feat.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#111214] tracking-[-0.02em]">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#52525B] mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Eyewear Lookbook Showcase */}
        <section
          id="erp-showcase"
          className="py-20 lg:py-28 bg-[#FFFFFF] border-t border-[#E4E4E7]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] mb-3">
                  <Database className="w-3.5 h-3.5" />
                  Connected Laravel Optical ERP
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#111214] tracking-[-0.03em] leading-[1.08]">
                  {cms.showcase_title}
                </h2>
                <p className="text-sm sm:text-base text-[#52525B] mt-3 leading-relaxed max-w-2xl">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-[#71717A] bg-[#F4F4F6] border border-[#E4E4E7] px-3.5 py-2 rounded-full self-start lg:self-auto">
                <span>Endpoint</span>
                <code className="font-mono text-[#111214] font-medium">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* Optometry & Styling Flow (Studio-Gray Band with Circular Optical Lens Steps) */}
        <section className="py-20 lg:py-28 bg-[#F4F4F6] border-y border-[#E4E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                Optometry &amp; Styling Flow
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111214] tracking-[-0.03em]">
                Precision From Exam to Final Fit
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] mt-3 leading-relaxed">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="rounded-3xl bg-[#FFFFFF] border border-[#E4E4E7] p-7 flex flex-col justify-between gap-6"
                >
                  <div className="relative w-16 h-16 rounded-full border border-[#111214]/25 bg-[#FFFFFF] flex items-center justify-center">
                    <span className="absolute inset-[5px] rounded-full border border-[#E4E4E7]" />
                    <span className="font-display text-xl font-medium text-[#111214] tracking-tight relative z-10">
                      {ws.step}
                    </span>
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#0284C7]" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-[#111214] text-lg tracking-[-0.015em]">
                      {ws.title}
                    </h3>
                    <p className="text-sm text-[#52525B] mt-2.5 leading-relaxed">
                      {ws.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials (Pure Gallery-White Minimalist Editorial Strip) */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 lg:py-28 bg-[#FFFFFF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                    Patron Perspectives
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111214] tracking-[-0.03em]">
                    Trusted by Clients &amp; Stakeholders
                  </h2>
                </div>
                <div className="text-xs font-mono text-[#71717A]">
                  VERIFIED OPTICAL RECORDS
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {cms.testimonials_json.map((t, idx) => (
                  <blockquote
                    key={idx}
                    className="border-t border-[#111214] pt-7 flex flex-col justify-between gap-8"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center gap-1.5" aria-label={`${t.rating || 5} out of 5`}>
                        {Array.from({ length: t.rating || 5 }).map((_, s) => (
                          <span
                            key={s}
                            className="w-2 h-2 rounded-full bg-[#0284C7]"
                          />
                        ))}
                      </div>
                      <p className="font-display text-lg text-[#111214] leading-relaxed tracking-[-0.01em]">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-4 border-t border-[#E4E4E7]">
                      <div className="font-semibold text-[#111214] text-sm">
                        {t.name}
                      </div>
                      <div className="text-xs text-[#71717A] mt-0.5">
                        {t.role} &middot; {t.organization}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQ Accordion */}
        <section className="py-20 lg:py-24 bg-[#FFFFFF] border-t border-[#E4E4E7]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                Optical Studio FAQ
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#111214] tracking-[-0.03em]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-[#52525B] mt-2.5">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner (Single Dramatic Stark-Black Architectural Block) */}
        <section className="py-16 lg:py-24 bg-[#FFFFFF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-[#111214] text-white p-10 sm:p-14 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                fill="none"
                className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 opacity-20"
              >
                <circle cx="180" cy="180" r="150" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="180" cy="180" r="105" stroke="#FFFFFF" strokeWidth="1" />
                <circle cx="180" cy="180" r="60" stroke="#0284C7" strokeWidth="1.5" />
              </svg>

              <div className="relative z-10 max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                  Private Studio Consultation
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-tight">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                  {cms.cta_banner_subtitle}
                </p>
              </div>

              <Link
                href={cms.cta_banner_button_link || "/contact"}
                className="relative z-10 shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#FFFFFF] text-[#111214] hover:bg-[#0284C7] hover:text-white text-sm font-semibold tracking-wide transition-colors"
              >
                {cms.cta_banner_button_text || "Contact Us"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
