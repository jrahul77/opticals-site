"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="border-b border-[#E4E4E7]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} className="border-t border-[#E4E4E7]">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group w-full flex items-center justify-between gap-6 py-6 text-left transition-colors"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-[#71717A] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display font-semibold text-[#111214] text-base sm:text-lg tracking-[-0.01em] group-hover:text-[#0284C7] transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isOpen
                    ? "bg-[#111214] border-[#111214] text-white"
                    : "bg-white border-[#E4E4E7] text-[#111214] group-hover:border-[#111214]"
                }`}
              >
                <Plus
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="pb-6 pl-8 sm:pl-10 pr-12 text-sm sm:text-[15px] text-[#52525B] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
