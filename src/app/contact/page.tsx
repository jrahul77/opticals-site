import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EC] text-[#2D1B14]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Warm Editorial Header */}
        <section className="relative overflow-hidden bg-[#FDF6EC] py-14 lg:py-20 border-b border-[#E6D5C1]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#4A6B53]/25 bg-[#4A6B53]/12 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A6B53]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A6B53]" />
                Direct ERP Contact Desk
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#2D1B14] tracking-[-0.025em]">
                Contact {cms.site_name}
              </h1>
              <p className="text-[#6B4F43] max-w-2xl text-base leading-relaxed">
                Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Details + Studio Inquiry Form */}
        <section className="py-14 lg:py-20 bg-[#F6E7D4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#FFFDF9] rounded-t-[2.75rem] rounded-b-[2rem] border border-[#E6D5C1] p-7 sm:p-8 space-y-6 shadow-sm shadow-[#2D1B14]/5">
                <div className="pb-4 border-b border-[#E6D5C1]">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D95D39] mb-1">
                    Studio Concierge
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#2D1B14]">
                    Reach Us Directly
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E6D5C1] bg-[#FDF6EC] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#D95D39]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E7062]">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-semibold text-[#2D1B14] hover:text-[#D95D39] transition-colors"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E6D5C1] bg-[#FDF6EC] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#4A6B53]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E7062]">
                        Phone
                      </div>
                      <div className="font-semibold text-[#2D1B14]">{cms.contact_phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E6D5C1] bg-[#FDF6EC] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#D95D39]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E7062]">
                        Address
                      </div>
                      <div className="text-[#6B4F43] leading-relaxed">
                        {cms.contact_address}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E6D5C1] bg-[#FDF6EC] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#4A6B53]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E7062]">
                        Operating Hours
                      </div>
                      <div className="text-[#6B4F43]">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#2D1B14] text-[#FDF6EC] rounded-3xl border border-[#4A2E22] p-6 space-y-2.5">
                <div className="flex items-center gap-2 font-display font-semibold text-[#FDF6EC] text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#D95D39]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#D6C2B2] leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-[#3A241B] border border-[#523428] px-1.5 py-0.5 rounded font-mono text-[#F6E7D4]">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#FFFDF9]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-[#FFFDF9] rounded-[2rem] border border-[#E6D5C1] p-8 text-sm text-[#6B4F43]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
