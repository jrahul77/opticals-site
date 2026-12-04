"use client";

import { useState } from "react";
import Link from "next/link";
import { Glasses, Microscope, MapPin, Tag, ArrowRight } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const products: any[] = erp.products || [];
  const brands: any[] = erp.brands || [];
  const branches: any[] = erp.branches || [];

  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  const brandMap = Object.fromEntries(brands.map((b) => [b.id, b.name]));
  const types = ["ALL", ...Array.from(new Set(products.map((p) => String(p.product_type || "frame"))))];
  const filtered = typeFilter === "ALL" ? products : products.filter((p) => String(p.product_type) === typeFilter);

  return (
    <div className="space-y-8">
      {/* Brand Strip */}
      {brands.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 mr-2">Authorized Brands:</span>
          {brands.map((b) => (
            <span key={b.id} className="px-3 py-1 rounded-full bg-white border border-zinc-200 text-xs font-semibold text-zinc-800 shadow-2xs">
              {b.name}
            </span>
          ))}
        </div>
      )}

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide border transition ${
                typeFilter === t
                  ? "bg-zinc-900 text-white border-zinc-900"
                  : "bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              {t.replace("_", " ")}
            </button>
          ))}
        </div>
        <Link href="/contact?type=eye_exam" className="text-xs font-bold text-cyan-700 hover:underline">
          Book Free Digital Eye Exam &rarr;
        </Link>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p) => {
          const mrp = Number(p.mrp || 0);
          const sp = Number(p.selling_price || mrp);
          const savePct = mrp > sp ? Math.round(((mrp - sp) / mrp) * 100) : 0;

          return (
            <div key={p.id} className="bg-white rounded-2xl border border-zinc-200 p-6 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                    <Glasses className="w-3 h-3" /> {String(p.product_type || "optical").replace("_", " ")}
                  </span>
                  {savePct > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <Tag className="w-3 h-3" /> Save {savePct}%
                    </span>
                  )}
                </div>
                <div className="text-xs font-semibold text-zinc-500">
                  {brandMap[p.brand_id] || "Studio Eyewear"} · <span className="font-mono">{p.sku}</span>
                </div>
                <h3 className="font-bold text-zinc-900 text-base mt-1">{p.name}</h3>
                {p.model_no && <div className="text-xs text-zinc-400 mt-1">Model: {p.model_no}</div>}
              </div>

              <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-extrabold text-zinc-900">₹{sp.toLocaleString("en-IN")}</span>
                    {mrp > sp && (
                      <span className="text-xs line-through text-zinc-400">₹{mrp.toLocaleString("en-IN")}</span>
                    )}
                  </div>
                  <div className="text-[11px] text-zinc-400">GST {p.tax_rate ?? 12}%</div>
                </div>
                <Link
                  href={`/contact?type=frame_styling&subject=${encodeURIComponent(`Try In-Store: ${p.name} (${p.sku})`)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-semibold transition"
                >
                  Book Trial <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Store Branches & Optical Labs */}
      {branches.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {branches.map((br) => (
            <div key={br.id} className="rounded-xl bg-zinc-900 text-white p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-cyan-400">{br.code}</span>
                  {br.has_lab && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300">
                      <Microscope className="w-3 h-3" /> In-House Optical Lab
                    </span>
                  )}
                </div>
                <div className="font-bold text-sm">{br.name}</div>
                <div className="text-xs text-zinc-400 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" /> {br.city}, {br.state}
                </div>
              </div>
              {br.phone && <div className="text-xs font-mono text-zinc-300">{br.phone}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
