"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Send, Loader2 } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";

export function ContactForm() {
  const searchParams = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [inquiryType, setInquiryType] = useState<string>(
    APP_CONFIG.inquiryTypes[0]?.value || "general"
  );
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [extra, setExtra] = useState<Record<string, string>>({});

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    type: "success" | "error";
    message: string;
    ref?: string;
  } | null>(null);

  useEffect(() => {
    const qType = searchParams.get("type");
    const qSubject = searchParams.get("subject");
    if (qType) setInquiryType(qType);
    if (qSubject) setSubject(qSubject);
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const cleanMetadata: Record<string, string> = {};
    for (const [k, v] of Object.entries(extra)) {
      if (v.trim()) cleanMetadata[k] = v.trim();
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          organization,
          inquiry_type: inquiryType,
          subject,
          message,
          metadata: Object.keys(cleanMetadata).length > 0 ? cleanMetadata : undefined,
        }),
      });
      const json = await res.json();

      if (res.ok && json.success) {
        setResult({
          type: "success",
          message:
            json.message ||
            "Your message has been delivered to our Laravel ERP Admin Panel!",
          ref: json.data?.reference_code,
        });
        setName("");
        setEmail("");
        setPhone("");
        setOrganization("");
        setSubject("");
        setMessage("");
        setExtra({});
      } else {
        setResult({
          type: "error",
          message:
            json.message ||
            "Please check your form details or verify the Laravel backend server is running.",
        });
      }
    } catch {
      setResult({
        type: "error",
        message: "Network error while sending inquiry to the ERP backend.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-2xl border border-[#E6D5C1] bg-[#FDF6EC] px-4 py-3 text-sm text-[#2D1B14] placeholder:text-[#9A7E6E] focus:bg-[#FFFDF9] focus:outline-none focus:border-[#D95D39] focus:ring-2 focus:ring-[#D95D39]/15 transition";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFDF9] rounded-[2rem] border border-[#E6D5C1] p-6 sm:p-10 space-y-6 shadow-sm shadow-[#2D1B14]/5"
    >
      <div className="pb-5 border-b border-[#E6D5C1]">
        <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A6B53] mb-1.5">
          Appointment &amp; Inquiry Desk
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2D1B14] tracking-[-0.02em]">
          Send Us an Inquiry
        </h2>
        <p className="text-sm text-[#6B4F43] mt-1.5 leading-relaxed">
          Every submission is logged immediately in the {APP_CONFIG.brand} Laravel Admin Panel under Contact Inquiries.
        </p>
      </div>

      {result && (
        <div
          className={`rounded-2xl p-4 border flex items-start gap-3 text-sm ${
            result.type === "success"
              ? "bg-[#4A6B53]/10 border-[#4A6B53]/30 text-[#2D1B14]"
              : "bg-rose-50 border-rose-200 text-rose-900"
          }`}
        >
          {result.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-[#4A6B53] shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-semibold">{result.message}</div>
            {result.ref && (
              <div className="text-xs mt-1.5 font-mono bg-[#FFFDF9] inline-block px-2.5 py-1 rounded-full border border-[#E6D5C1] text-[#2D1B14]">
                Reference ID: {result.ref}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (512) 555-0183"
            className={inputClass}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
            Organization / Affiliation
          </label>
          <input
            type="text"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company, family, or institute name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
            Inquiry Category
          </label>
          <select
            value={inquiryType}
            onChange={(e) => setInquiryType(e.target.value)}
            className={inputClass}
          >
            {APP_CONFIG.inquiryTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>

        {APP_CONFIG.extraFields.map((field) => (
          <div key={field.key}>
            <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
              {field.label}
            </label>
            <input
              type="text"
              value={extra[field.key] || ""}
              onChange={(e) =>
                setExtra((prev) => ({ ...prev, [field.key]: e.target.value }))
              }
              placeholder={field.placeholder}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
          Subject *
        </label>
        <input
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can our studio optometrists assist you?"
          className={inputClass}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6B4F43] mb-2">
          Message *
        </label>
        <textarea
          required
          rows={5}
          minLength={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share relevant prescription details, preferred appointment dates, or frame inquiries..."
          className={inputClass}
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D95D39] hover:bg-[#BF4B2A] text-[#FFFDF9] text-sm font-semibold tracking-wide shadow-sm shadow-[#D95D39]/25 transition-colors disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Submitting to ERP...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> Submit Inquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
