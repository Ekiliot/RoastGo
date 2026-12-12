"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, RotateCcw, Sparkles } from "lucide-react";
import { ADDONS, Language, UI_COPY } from "@/data/menu";
import { SwapBlock } from "./Swap";

interface AddonsSectionProps {
  lang: Language;
}

export function AddonsSection({ lang }: AddonsSectionProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const copy = UI_COPY[lang];

  const toggleAddon = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalExtra = ADDONS.reduce(
    (sum, addon) => (selectedIds.includes(addon.id) ? sum + addon.price : sum),
    0
  );

  return (
    <section
      aria-labelledby="addons-heading"
      className="rounded-[24px] border border-[#E6DFD3] bg-white p-5 shadow-[0_8px_28px_-18px_rgba(35,31,30,0.16)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C86D3B]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Extras</span>
          </div>
          <SwapBlock swapKey={`addons-h-${lang}`}>
            <h2
              id="addons-heading"
              className="mt-1 text-[20px] font-extrabold tracking-[-0.02em] text-[#231F1E]"
            >
              {copy.addonsTitle}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#6F6761]">
              {copy.addonsSubtitle}
            </p>
          </SwapBlock>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {ADDONS.map((addon) => {
          const isSelected = selectedIds.includes(addon.id);
          return (
            <motion.button
              key={addon.id}
              type="button"
              whileTap={{ scale: 0.985 }}
              onClick={() => toggleAddon(addon.id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 text-left transition-colors duration-200 ${
                isSelected
                  ? "border-[#231F1E] bg-[#231F1E] text-[#F5F2EB]"
                  : "border-[#EAE3D7] bg-[#FAF8F4] text-[#231F1E] hover:border-[#C86D3B]/60 hover:bg-white"
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                    isSelected
                      ? "bg-[#C86D3B] text-white"
                      : "bg-white text-[#6F6761] ring-1 ring-[#E6DFD3]"
                  }`}
                >
                  {isSelected ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
                <SwapBlock swapKey={`${addon.id}-${lang}`} className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold leading-snug">
                    {addon.name[lang]}
                  </p>
                  <p
                    className={`truncate text-[11.5px] ${
                      isSelected ? "text-[#F5F2EB]/70" : "text-[#6F6761]"
                    }`}
                  >
                    {addon.detail[lang]}
                  </p>
                </SwapBlock>
              </div>

              <span
                className={`shrink-0 font-mono text-[13px] font-semibold ${
                  isSelected ? "text-[#F5F2EB]" : "text-[#C86D3B]"
                }`}
              >
                +{addon.price} MDL
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {totalExtra > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 14 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <div className="flex items-center justify-between rounded-2xl bg-[#F5F2EB] px-4 py-3">
              <span className="text-[12.5px] font-medium text-[#231F1E]">
                {copy.addonsSelectedPrefix}{" "}
                <strong className="font-mono text-[#C86D3B]">
                  +{totalExtra} MDL
                </strong>
              </span>
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-[#6F6761] transition-colors hover:text-[#231F1E]"
              >
                <RotateCcw className="h-3 w-3" />
                {copy.addonsReset}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
