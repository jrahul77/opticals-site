"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl border bg-[#FFFDF9] transition-colors ${
              isOpen ? "border-[#D95D39]/50 shadow-sm shadow-[#2D1B14]/5" : "border-[#E6D5C1]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group w-full flex items-center justify-between gap-5 px-6 py-5 text-left transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-semibold text-[#D95D39] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display font-semibold text-[#2D1B14] text-base sm:text-lg tracking-[-0.01em] group-hover:text-[#D95D39] transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                  isOpen
                    ? "bg-[#D95D39] text-[#FFFDF9]"
                    : "bg-[#F6E7D4] text-[#D95D39] group-hover:bg-[#D95D39] group-hover:text-[#FFFDF9]"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-6 pl-14 sm:pl-16 pr-10 text-sm sm:text-[15px] text-[#6B4F43] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
