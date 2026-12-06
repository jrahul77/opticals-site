import Link from "next/link";
import { Target, Eye, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EC] text-[#2D1B14]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Warm Editorial Header */}
        <section className="relative overflow-hidden bg-[#FDF6EC] py-16 lg:py-24 border-b border-[#E6D5C1]">
          <svg
            aria-hidden="true"
            viewBox="0 0 420 420"
            fill="none"
            className="pointer-events-none select-none absolute -right-16 top-1/2 -translate-y-1/2 w-80 h-80 lg:w-[420px] lg:h-[420px] opacity-80"
          >
            <circle cx="210" cy="210" r="190" stroke="#E6D5C1" strokeWidth="1" />
            <circle cx="210" cy="210" r="135" stroke="#E6D5C1" strokeWidth="1" />
            <circle
              cx="210"
              cy="210"
              r="80"
              stroke="#D95D39"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="4 6"
            />
          </svg>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4A6B53]/25 bg-[#4A6B53]/12 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A6B53]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B53]" />
                About {cms.site_name}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#2D1B14] tracking-[-0.025em] leading-[1.06]">
                {cms.about_title}
              </h1>
              <p className="text-base sm:text-lg text-[#6B4F43] leading-relaxed max-w-2xl">
                {cms.about_subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Story, Stats, Mission & Vision */}
        <section className="py-16 lg:py-24 bg-[#FFFDF9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D95D39]">
                Atelier Narrative
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2D1B14] tracking-[-0.02em]">
                Our Story
              </h2>
              <p className="text-[#6B4F43] leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
                {(cms.stats_json || []).map((s, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#E6D5C1] p-5 bg-[#FDF6EC]"
                  >
                    <div className="font-display text-2xl font-semibold text-[#2D1B14] tracking-tight">
                      {s.value}
                      <span className="text-[#D95D39]">{s.suffix || ""}</span>
                    </div>
                    <div className="text-xs text-[#6B4F43] mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-t-[2.5rem] rounded-b-3xl border border-[#E6D5C1] p-7 bg-[#F6E7D4]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-full bg-[#D95D39] text-[#FFFDF9] flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </span>
                  <h3 className="font-display font-semibold text-[#2D1B14] text-xl">
                    Our Mission
                  </h3>
                </div>
                <p className="text-sm text-[#6B4F43] leading-relaxed">{cms.mission}</p>
              </div>

              <div className="rounded-t-[2.5rem] rounded-b-3xl border border-[#E6D5C1] p-7 bg-[#4A6B53] text-[#FDF6EC]">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-full bg-[#FFFDF9] text-[#4A6B53] flex items-center justify-center">
                    <Eye className="w-4 h-4" />
                  </span>
                  <h3 className="font-display font-semibold text-[#FFFDF9] text-xl">
                    Our Vision
                  </h3>
                </div>
                <p className="text-sm text-[#FDF6EC]/90 leading-relaxed">{cms.vision}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-16 lg:py-24 border-y border-[#E6D5C1] bg-[#F6E7D4]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D95D39] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D95D39]" />
                Guiding Principles
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2D1B14] tracking-[-0.025em] mb-10">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-[#FFFDF9] rounded-t-[2.5rem] rounded-b-3xl border border-[#E6D5C1] p-7 space-y-4 shadow-sm shadow-[#2D1B14]/5"
                  >
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-display text-xs font-bold ${
                        i % 2 === 0
                          ? "bg-[#D95D39] text-[#FFFDF9]"
                          : "bg-[#4A6B53] text-[#FFFDF9]"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <h3 className="font-display font-semibold text-[#2D1B14] text-xl tracking-[-0.015em]">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#6B4F43] leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-16 lg:py-24 bg-[#FDF6EC]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#4A6B53] mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B53]" />
                Clinical &amp; Curation Leadership
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2D1B14] tracking-[-0.025em] mb-10">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="rounded-3xl border border-[#E6D5C1] p-7 bg-[#FFFDF9] hover:border-[#D95D39]/50 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-12 h-14 rounded-t-full rounded-b-xl bg-[#2D1B14] text-[#FDF6EC] flex items-center justify-center font-display font-semibold text-sm mb-5">
                      {member.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <h3 className="font-display font-semibold text-[#2D1B14] text-xl tracking-[-0.01em]">
                      {member.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#D95D39] mt-1 tracking-wide">
                      {member.role}
                    </div>
                    <p className="text-sm text-[#6B4F43] mt-3.5 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-14 text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D95D39] hover:bg-[#BF4B2A] text-[#FFFDF9] text-sm font-semibold tracking-wide shadow-md shadow-[#D95D39]/25 transition-colors"
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
