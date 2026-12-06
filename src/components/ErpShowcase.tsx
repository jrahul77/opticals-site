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
        <div className="flex flex-wrap items-center gap-2.5 pb-6 border-b border-[#E6D5C1]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B4F43] mr-2">
            Authorized Houses
          </span>
          {brands.map((b) => (
            <span
              key={b.id}
              className="px-3.5 py-1.5 rounded-full bg-[#FDF6EC] border border-[#E6D5C1] text-xs font-medium text-[#2D1B14] tracking-wide"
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
                    ? "bg-[#D95D39] text-[#FFFDF9] border-[#D95D39] shadow-sm shadow-[#D95D39]/25"
                    : "bg-[#FFFDF9] text-[#6B4F43] border-[#E6D5C1] hover:border-[#2D1B14] hover:text-[#2D1B14]"
                }`}
              >
                {t.replace("_", " ")}
              </button>
            );
          })}
        </div>

        <Link
          href="/contact?type=eye_exam"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A6B53] hover:text-[#D95D39] transition-colors tracking-wide"
        >
          Book Free Digital Eye Exam <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Lookbook Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filtered.map((p) => {
          const mrp = Number(p.mrp || 0);
          const sp = Number(p.selling_price || mrp);
          const savePct = mrp > sp ? Math.round(((mrp - sp) / mrp) * 100) : 0;

          return (
            <article
              key={p.id}
              className="group bg-[#FFFDF9] rounded-t-[2.75rem] rounded-b-3xl border border-[#E6D5C1] hover:border-[#D95D39]/60 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#2D1B14]/8 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Arch-Tinted Apricot-Sand Boutique Plate */}
              <div>
                <div className="relative bg-[#F6E7D4] px-6 pt-6 pb-6 border-b border-[#E6D5C1] overflow-hidden">
                  {/* Subtle vintage eyewear lens motif */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 120"
                    className="absolute -right-6 -bottom-6 w-36 h-24 text-[#2D1B14]/[0.07] pointer-events-none"
                    fill="none"
                  >
                    <circle cx="72" cy="62" r="40" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="132" cy="62" r="40" stroke="#D95D39" strokeOpacity="0.28" strokeWidth="1.2" />
                    <path d="M112 62 C106 54, 98 54, 92 62" stroke="currentColor" strokeWidth="1.2" />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#4A6B53] text-[#FDF6EC]">
                      <Glasses className="w-3 h-3 text-[#F6E7D4]" />
                      {String(p.product_type || "optical").replace("_", " ")}
                    </span>
                    {savePct > 0 && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D95D39] bg-[#FFFDF9] border border-[#D95D39]/25 px-2.5 py-0.5 rounded-full">
                        Save {savePct}%
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 mt-6 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-semibold text-[#2D1B14] tracking-wide">
                      {brandMap[p.brand_id] || "Studio Eyewear"}
                    </span>
                    <span className="font-mono text-[11px] text-[#6B4F43]">{p.sku}</span>
                  </div>
                </div>

                {/* Editorial Details */}
                <div className="p-6 pb-5">
                  <h3 className="font-display font-semibold text-[#2D1B14] text-xl leading-snug tracking-[-0.015em] group-hover:text-[#D95D39] transition-colors">
                    {p.name}
                  </h3>
                  {p.model_no && (
                    <div className="text-xs text-[#6B4F43] mt-2 font-mono">
                      Model &middot; {p.model_no}
                    </div>
                  )}
                </div>
              </div>

              {/* Pricing & Trial Action */}
              <div className="px-6 py-5 border-t border-[#E6D5C1] bg-[#FDF6EC]/50 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold text-[#D95D39] tracking-tight">
                      ${sp.toLocaleString("en-US")}
                    </span>
                    {mrp > sp && (
                      <span className="text-xs line-through text-[#8E7062]">
                        ${mrp.toLocaleString("en-US")}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#6B4F43] mt-0.5">
                    Incl. custom optical fit &middot; FSA/HSA eligible
                  </div>
                </div>

                <Link
                  href={`/contact?type=frame_styling&subject=${encodeURIComponent(
                    `Try In-Store: ${p.name} (${p.sku})`
                  )}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#2D1B14] text-[#FDF6EC] hover:bg-[#D95D39] text-xs font-semibold transition-colors shrink-0"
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
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#6B4F43]">
              Optical Studios &amp; In-House Labs
            </h3>
            <span className="text-xs text-[#6B4F43]">
              {branches.length} Active Locations
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {branches.map((br) => (
              <div
                key={br.id}
                className="rounded-3xl bg-[#FDF6EC] border border-[#E6D5C1] p-6 flex flex-col justify-between gap-4 hover:border-[#D95D39]/60 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-xs font-semibold text-[#D95D39]">
                      {br.code}
                    </span>
                    {br.has_lab && (
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#4A6B53]/12 text-[#4A6B53] border border-[#4A6B53]/25">
                        <Microscope className="w-3 h-3 text-[#4A6B53]" /> Optical Lab
                      </span>
                    )}
                  </div>
                  <div className="font-display font-semibold text-[#2D1B14] text-lg tracking-[-0.01em]">
                    {br.name}
                  </div>
                  <div className="text-xs text-[#6B4F43] mt-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#D95D39]" />
                    {br.city}, {br.state}
                  </div>
                </div>
                {br.phone && (
                  <div className="pt-3 border-t border-[#E6D5C1] text-xs font-mono text-[#2D1B14]">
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
