import { Shield } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111214]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-[#FFFFFF] border-b border-[#E4E4E7] py-14 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E4E4E7] bg-[#F4F4F6] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#111214]">
              <Shield className="w-3.5 h-3.5 text-[#0284C7]" /> Legal &amp; Privacy Governance
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#111214] tracking-[-0.03em]">
              Privacy Policy
            </h1>
            <p className="text-[#71717A] text-sm">
              {cms.site_name} &middot; Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16 bg-[#F4F4F6]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FFFFFF] rounded-[2rem] border border-[#E4E4E7] p-7 sm:p-12">
              <MarkdownRenderer content={cms.privacy_policy_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
