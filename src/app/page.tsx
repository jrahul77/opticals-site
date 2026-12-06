import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Database, Star } from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

function splitHeroHeadline(title: string): { lead: string; accent: string } {
  const words = (title || "").trim().split(/\s+/);
  if (words.length <= 2) {
    return { lead: title, accent: "" };
  }
  const splitAt = Math.max(1, words.length - 3);
  return {
    lead: words.slice(0, splitAt).join(" "),
    accent: words.slice(splitAt).join(" "),
  };
}

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();
  const { lead: heroLead, accent: heroAccent } = splitHeroHeadline(cms.hero_title);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EC] text-[#2D1B14]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Warm Sunlit Editorial Lookbook Split Hero */}
        <section className="relative overflow-hidden bg-[#FDF6EC] pt-14 pb-20 lg:pt-20 lg:pb-28">
          {/* Subtle sunlit terracotta radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#F6E7D4]/80 blur-3xl"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column: Editorial Copy & Pill CTAs */}
              <div className="lg:col-span-7 space-y-7">
                {cms.hero_badge && (
                  <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#4A6B53]/25 bg-[#4A6B53]/12 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A6B53]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B53]" />
                    {cms.hero_badge}
                  </div>
                )}

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.85rem] font-semibold text-[#2D1B14] tracking-[-0.025em] leading-[1.06]">
                  {heroLead}
                  {heroAccent ? (
                    <>
                      {" "}
                      <span className="italic font-medium text-[#D95D39]">
                        {heroAccent}
                      </span>
                    </>
                  ) : null}
                </h1>

                <p className="text-base sm:text-lg text-[#6B4F43] max-w-2xl leading-relaxed">
                  {cms.hero_subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href={cms.hero_cta_link || "/contact"}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D95D39] text-[#FFFDF9] text-sm font-semibold tracking-wide hover:bg-[#BF4B2A] shadow-md shadow-[#D95D39]/25 transition-colors"
                  >
                    {cms.hero_cta_text || "Get Started"}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  {cms.hero_secondary_cta_text && (
                    <Link
                      href={cms.hero_secondary_cta_link || "#erp-showcase"}
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#2D1B14] text-[#2D1B14] text-sm font-semibold tracking-wide hover:bg-[#2D1B14] hover:text-[#FDF6EC] transition-colors"
                    >
                      {cms.hero_secondary_cta_text}
                    </Link>
                  )}
                </div>

                <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#6B4F43]">
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#F6E7D4] border border-[#E6D5C1] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#4A6B53]" />
                    </span>
                    Powered by Laravel ERP Backend
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#F6E7D4] border border-[#E6D5C1] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#4A6B53]" />
                    </span>
                    Admin-Editable CMS
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#F6E7D4] border border-[#E6D5C1] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#4A6B53]" />
                    </span>
                    Real-Time Contact Inbox Sync
                  </span>
                </div>
              </div>

              {/* Right Column: Arch-Topped Deep Tortoiseshell Lookbook Frame */}
              <div className="lg:col-span-5">
                <div className="p-2.5 rounded-t-[6rem] rounded-b-[2rem] bg-[#F6E7D4] border border-[#E6D5C1] shadow-xl shadow-[#2D1B14]/10">
                  <div className="relative overflow-hidden rounded-t-[5.5rem] rounded-b-3xl bg-[#2D1B14] text-[#FDF6EC] border border-[#4A2E22] p-7 sm:p-8 space-y-6">
                    {/* Decorative subtle eyewear silhouette */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 260 120"
                      fill="none"
                      className="pointer-events-none absolute -top-4 -right-6 w-48 h-24 opacity-15"
                    >
                      <circle cx="80" cy="62" r="42" stroke="#F6E7D4" strokeWidth="1.2" />
                      <circle cx="176" cy="62" r="42" stroke="#D95D39" strokeWidth="1.2" />
                      <path d="M122 58 C126 50, 130 50, 134 58" stroke="#F6E7D4" strokeWidth="1.2" />
                    </svg>

                    <div className="relative z-10 flex items-center justify-between gap-3 pt-2">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4A6B53] text-[#FDF6EC] text-[11px] font-semibold tracking-wide">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            connected ? "bg-[#FDF6EC] animate-pulse" : "bg-[#F6E7D4]/70"
                          }`}
                        />
                        {connected ? "Live Optical ERP" : "Atelier Ready"}
                      </span>

                      <a
                        href={`${apiBaseUrl}/website-cms`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#FFFDF9]/10 hover:bg-[#D95D39] border border-[#F6E7D4]/25 text-xs font-semibold text-[#FDF6EC] transition-colors"
                      >
                        Edit CMS <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div className="relative z-10 pb-5 border-b border-[#4A2E22]">
                      <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                        Milanese Atelier Telemetry
                      </div>
                      <div className="font-display text-2xl font-semibold text-[#FDF6EC] mt-1">
                        {cms.site_name}
                      </div>
                    </div>

                    {cms.hero_image_url ? (
                      <div className="relative z-10 overflow-hidden rounded-t-[3rem] rounded-b-2xl border border-[#4A2E22] bg-[#21130D]">
                        <img
                          src={cms.hero_image_url}
                          alt={cms.site_name}
                          className="w-full h-44 object-cover"
                        />
                      </div>
                    ) : null}

                    <div className="relative z-10 grid grid-cols-2 gap-3.5">
                      {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl bg-[#3A241B]/80 border border-[#523428] p-4 flex flex-col justify-between gap-2"
                        >
                          <div className="font-display text-2xl sm:text-3xl font-semibold text-[#FDF6EC] tracking-tight">
                            {st.value}
                            <span className="text-[#D95D39]">{st.suffix || ""}</span>
                          </div>
                          <div className="text-[11px] font-medium text-[#D6C2B2] leading-snug">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="relative z-10 text-[11px] text-[#B89F8D] text-center pt-1">
                      Update homepage copy live in Laravel Admin &rarr; Website CMS
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Modules Grid */}
        <section className="py-20 lg:py-28 bg-[#FDF6EC] border-t border-[#E6D5C1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D95D39] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39]" />
                  Integrated Optical Modules
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#2D1B14] tracking-[-0.025em] leading-[1.08]">
                  {cms.features_section_title}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#6B4F43] max-w-md leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(cms.features_json || []).map((feat, idx) => {
                const isTerracotta = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className="group rounded-3xl border border-[#E6D5C1] bg-[#FFFDF9] p-7 sm:p-8 hover:-translate-y-1 hover:border-[#D95D39]/50 hover:shadow-lg hover:shadow-[#2D1B14]/6 transition-all duration-300 flex flex-col justify-between gap-6"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-display text-sm font-bold shadow-sm shrink-0 transition-transform duration-300 group-hover:scale-105 ${
                          isTerracotta
                            ? "bg-[#D95D39] text-[#FFFDF9]"
                            : "bg-[#4A6B53] text-[#FFFDF9]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      {feat.badge && (
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full border ${
                            isTerracotta
                              ? "border-[#D95D39]/25 bg-[#D95D39]/10 text-[#D95D39]"
                              : "border-[#4A6B53]/25 bg-[#4A6B53]/10 text-[#4A6B53]"
                          }`}
                        >
                          {feat.badge}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#2D1B14] tracking-[-0.015em]">
                        {feat.title}
                      </h3>
                      <p className="text-sm text-[#6B4F43] mt-2.5 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Eyewear Lookbook Showcase */}
        <section
          id="erp-showcase"
          className="py-20 lg:py-28 bg-[#FFFDF9] border-t border-[#E6D5C1]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A6B53] mb-3">
                  <Database className="w-3.5 h-3.5" />
                  Connected Laravel Optical ERP
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#2D1B14] tracking-[-0.025em] leading-[1.08]">
                  {cms.showcase_title}
                </h2>
                <p className="text-sm sm:text-base text-[#6B4F43] mt-3 leading-relaxed max-w-2xl">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-[#6B4F43] bg-[#FDF6EC] border border-[#E6D5C1] px-3.5 py-2 rounded-full self-start lg:self-auto">
                <span>Endpoint</span>
                <code className="font-mono text-[#2D1B14] font-medium">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* 4-Step Bespoke Optical Fitting (Vintage Sunglass Sage-Olive Section Band) */}
        <section className="py-20 lg:py-28 bg-[#4A6B53] text-[#FDF6EC] border-y border-[#3B5743]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6E7D4] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F6E7D4]" />
                Bespoke Optical Fitting
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FFFDF9] tracking-[-0.025em]">
                Precision From Exam to Final Fit
              </h2>
              <p className="text-sm sm:text-base text-[#FDF6EC]/85 mt-3 leading-relaxed">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="rounded-t-[2.5rem] rounded-b-2xl bg-[#FFFDF9] text-[#2D1B14] border border-[#E6D5C1] p-7 flex flex-col justify-between gap-6 shadow-lg shadow-[#21130D]/15"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-[#D95D39] tracking-tight">
                      {ws.step}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F6E7D4] border border-[#E6D5C1] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#4A6B53]" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-[#2D1B14] text-xl tracking-[-0.015em]">
                      {ws.title}
                    </h3>
                    <p className="text-sm text-[#6B4F43] mt-2.5 leading-relaxed">
                      {ws.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials (Warm Apricot-Sand Editorial Patron Stories) */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 lg:py-28 bg-[#F6E7D4] border-b border-[#E6D5C1]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
                <div>
                  <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D95D39] mb-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39]" />
                    Patron Stories
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2D1B14] tracking-[-0.025em]">
                    Trusted by Clients &amp; Stakeholders
                  </h2>
                </div>
                <div className="text-xs font-mono text-[#6B4F43] bg-[#FFFDF9]/80 border border-[#E6D5C1] px-3.5 py-1.5 rounded-full self-start sm:self-auto">
                  VERIFIED OPTICAL RECORDS
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {cms.testimonials_json.map((t, idx) => (
                  <blockquote
                    key={idx}
                    className="rounded-t-[2.5rem] rounded-b-3xl bg-[#FFFDF9] border border-[#E6D5C1] p-7 sm:p-8 flex flex-col justify-between gap-8 shadow-sm shadow-[#2D1B14]/5"
                  >
                    <div className="space-y-5">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${t.rating || 5} out of 5`}
                      >
                        {Array.from({ length: t.rating || 5 }).map((_, s) => (
                          <Star
                            key={s}
                            className="w-4 h-4 fill-[#D95D39] text-[#D95D39]"
                          />
                        ))}
                      </div>
                      <p className="font-display italic text-lg sm:text-xl text-[#2D1B14] leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <footer className="pt-4 border-t border-[#E6D5C1]">
                      <div className="font-semibold text-[#2D1B14] text-sm">
                        {t.name}
                      </div>
                      <div className="text-xs text-[#6B4F43] mt-0.5">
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
        <section className="py-20 lg:py-24 bg-[#FDF6EC]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-12">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A6B53] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B53]" />
                Optical Studio FAQ
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2D1B14] tracking-[-0.025em]">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-[#6B4F43] mt-2.5">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom CTA Banner (Vibrant Burnt-Sienna Editorial Invitation) */}
        <section className="py-16 lg:py-24 bg-[#FDF6EC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#D95D39] text-[#FFFDF9] p-10 sm:p-14 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl shadow-[#D95D39]/25">
              <svg
                aria-hidden="true"
                viewBox="0 0 360 360"
                fill="none"
                className="pointer-events-none absolute -right-12 -top-12 w-72 h-72 opacity-20"
              >
                <circle cx="180" cy="180" r="150" stroke="#FDF6EC" strokeWidth="1.2" />
                <circle cx="180" cy="180" r="105" stroke="#FDF6EC" strokeWidth="1.2" />
                <circle cx="180" cy="180" r="60" stroke="#2D1B14" strokeWidth="1.5" />
              </svg>

              <div className="relative z-10 max-w-2xl space-y-3">
                <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6E7D4]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F6E7D4]" />
                  Private Studio Consultation
                </div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold tracking-[-0.025em] leading-tight text-[#FFFDF9]">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-[#FDF6EC]/90 text-sm sm:text-base leading-relaxed">
                  {cms.cta_banner_subtitle}
                </p>
              </div>

              <Link
                href={cms.cta_banner_button_link || "/contact"}
                className="relative z-10 shrink-0 inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#2D1B14] text-[#FDF6EC] hover:bg-[#21130D] text-sm font-semibold tracking-wide shadow-md shadow-[#21130D]/25 transition-colors"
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
