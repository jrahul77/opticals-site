"use client";

import { useState } from "react";
import Link from "next/link";
import { Glasses, Microscope, MapPin, ArrowRight, ArrowUpRight } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const products: any[] = erp.products || [];
  const brands: any[] = erp.brands || [];
  const branches: any[] = erp.branches || [];

  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  const brandMap = Object.fromEntries(brands.map((b) => [b.id, b.name]));
  const types = [
    "ALL",
    ...Array.from(new Set(products.map((p) => String(p.product_type || "frame")))),
  ];
  const filtered =
    typeFilter === "ALL"
      ? products
      : products.filter((p) => String(p.product_type) === typeFilter);

  return (
    <div className="space-y-12">
      {/* Authorized Houses Strip */}
      {brands.length > 0 && (
        <div className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#E4E4E7]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#71717A] mr-2">
            Authorized Houses
          </span>
          {brands.map((b) => (
            <span
              key={b.id}
              className="px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E4E4E7] text-xs font-medium text-[#111214] tracking-wide"
            >
              {b.name}
            </span>
          ))}
        </div>
      )}

      {/* Filter Pills + Clinical CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {types.map((t) => {
            const isActive = typeFilter === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTypeFilter(t)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.1em] border transition-colors ${
                  isActive
                    ? "bg-[#111214] text-white border-[#111214]"
                    : "bg-[#FFFFFF] text-[#52525B] border-[#E4E4E7] hover:border-[#111214] hover:text-[#111214]"
                }`}
              >
                {t.replace("_", " ")}
              </button>
            );
          })}
        </div>

        <Link
          href="/contact?type=eye_exam"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] hover:text-[#111214] transition-colors tracking-wide"
        >
          Book Free Digital Eye Exam <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Lookbook Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => {
          const mrp = Number(p.mrp || 0);
          const sp = Number(p.selling_price || mrp);
          const savePct = mrp > sp ? Math.round(((mrp - sp) / mrp) * 100) : 0;

          return (
            <article
              key={p.id}
              className="group bg-[#FFFFFF] rounded-3xl border border-[#E4E4E7] hover:border-[#111214] transition-colors duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Architectural Gallery Plate */}
              <div>
                <div className="relative bg-[#F4F4F6] px-6 pt-5 pb-6 border-b border-[#E4E4E7] overflow-hidden">
                  {/* Subtle optical lens concentric circles */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 120"
                    className="absolute -right-6 -bottom-6 w-36 h-24 text-[#111214]/[0.06] pointer-events-none"
                    fill="none"
                  >
                    <circle cx="90" cy="60" r="52" stroke="currentColor" strokeWidth="1" />
                    <circle cx="90" cy="60" r="36" stroke="currentColor" strokeWidth="1" />
                    <circle
                      cx="120"
                      cy="60"
                      r="52"
                      stroke="#0284C7"
                      strokeOpacity="0.22"
                      strokeWidth="1"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E4E4E7] text-[#111214]">
                      <Glasses className="w-3 h-3 text-[#0284C7]" />
                      {String(p.product_type || "optical").replace("_", " ")}
                    </span>
                    {savePct > 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0284C7] bg-[#FFFFFF] border border-[#0284C7]/25 px-2.5 py-0.5 rounded-full">
                        Save {savePct}%
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 mt-6 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#111214] tracking-wide">
                      {brandMap[p.brand_id] || "Studio Eyewear"}
                    </span>
                    <span className="font-mono text-[11px] text-[#71717A]">{p.sku}</span>
                  </div>
                </div>

                {/* Editorial Details */}
                <div className="p-6 pb-5">
                  <h3 className="font-display font-semibold text-[#111214] text-lg leading-snug tracking-[-0.015em] group-hover:text-[#0284C7] transition-colors">
                    {p.name}
                  </h3>
                  {p.model_no && (
                    <div className="text-xs text-[#71717A] mt-2 font-mono">
                      Model &middot; {p.model_no}
                    </div>
                  )}
                </div>
              </div>

              {/* Pricing & Trial Action */}
              <div className="px-6 py-5 border-t border-[#E4E4E7] flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-xl font-bold text-[#111214] tracking-tight">
                      ₹{sp.toLocaleString("en-IN")}
                    </span>
                    {mrp > sp && (
                      <span className="text-xs line-through text-[#A1A1AA]">
                        ₹{mrp.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#71717A] mt-0.5">
                    Incl. optical fit &middot; GST {p.tax_rate ?? 12}%
                  </div>
                </div>

                <Link
                  href={`/contact?type=frame_styling&subject=${encodeURIComponent(
                    `Try In-Store: ${p.name} (${p.sku})`
                  )}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#111214] text-[#111214] hover:bg-[#111214] hover:text-white text-xs font-semibold transition-colors shrink-0"
                >
                  Book Trial <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Store Studios & Optical Labs */}
      {branches.length > 0 && (
        <div className="pt-4">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#71717A]">
              Optical Studios &amp; In-House Labs
            </h3>
            <span className="text-xs text-[#71717A]">
              {branches.length} Active Locations
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {branches.map((br) => (
              <div
                key={br.id}
                className="rounded-3xl bg-[#FFFFFF] border border-[#E4E4E7] p-6 flex flex-col justify-between gap-4 hover:border-[#111214] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#0284C7]">
                      {br.code}
                    </span>
                    {br.has_lab && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#F4F4F6] text-[#111214] border border-[#E4E4E7]">
                        <Microscope className="w-3 h-3 text-[#0284C7]" /> Optical Lab
                      </span>
                    )}
                  </div>
                  <div className="font-display font-semibold text-[#111214] text-base tracking-[-0.01em]">
                    {br.name}
                  </div>
                  <div className="text-xs text-[#52525B] mt-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#71717A]" />
                    {br.city}, {br.state}
                  </div>
                </div>
                {br.phone && (
                  <div className="pt-3 border-t border-[#E4E4E7] text-xs font-mono text-[#111214]">
                    {br.phone}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
