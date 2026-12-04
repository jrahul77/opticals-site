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
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111214]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Gallery-White Editorial Header */}
        <section className="relative overflow-hidden bg-[#FFFFFF] py-14 lg:py-20 border-b border-[#E4E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-[#F4F4F6] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                Direct ERP Contact Desk
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#111214] tracking-[-0.03em]">
                Contact {cms.site_name}
              </h1>
              <p className="text-[#52525B] max-w-2xl text-base leading-relaxed">
                Submit your inquiry below — it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Details + Studio Inquiry Form */}
        <section className="py-14 lg:py-20 bg-[#F4F4F6]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#FFFFFF] rounded-[2rem] border border-[#E4E4E7] p-7 sm:p-8 space-y-6">
                <div className="pb-4 border-b border-[#E4E4E7]">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284C7] mb-1">
                    Studio Concierge
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#111214]">
                    Reach Us Directly
                  </h2>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E4E4E7] bg-[#F4F4F6] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-[#0284C7]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#71717A]">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-semibold text-[#111214] hover:text-[#0284C7] transition-colors"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E4E4E7] bg-[#F4F4F6] flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-[#111214]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#71717A]">
                        Phone
                      </div>
                      <div className="font-semibold text-[#111214]">{cms.contact_phone}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E4E4E7] bg-[#F4F4F6] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-[#111214]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#71717A]">
                        Address
                      </div>
                      <div className="text-[#52525B] leading-relaxed">
                        {cms.contact_address}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full border border-[#E4E4E7] bg-[#F4F4F6] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-[#111214]" />
                    </span>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#71717A]">
                        Operating Hours
                      </div>
                      <div className="text-[#52525B]">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#FFFFFF] rounded-3xl border border-[#E4E4E7] p-6 space-y-2.5">
                <div className="flex items-center gap-2 font-display font-semibold text-[#111214] text-sm">
                  <ShieldCheck className="w-4 h-4 text-[#0284C7]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#52525B] leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-[#F4F4F6] border border-[#E4E4E7] px-1.5 py-0.5 rounded font-mono text-[#111214]">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#111214]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-[#FFFFFF] rounded-[2rem] border border-[#E4E4E7] p-8 text-sm text-[#71717A]">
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
