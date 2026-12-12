"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Leaf } from "lucide-react";
import { BadgeType, Language, MenuItem, UI_COPY } from "@/data/menu";
import { SwapBlock, SwapText } from "./Swap";

interface DrinkCardProps {
  item: MenuItem;
  lang: Language;
  index: number;
  plantMilkFilter: boolean;
}

const badgeStyles: Record<BadgeType, string> = {
  hit: "bg-[#C86D3B] text-white",
  new: "bg-[#231F1E] text-[#F5F2EB]",
  decaf: "bg-[#F5F2EB]/95 text-[#231F1E] ring-1 ring-[#231F1E]/15",
};

export function DrinkCard({
  item,
  lang,
  index,
  plantMilkFilter,
}: DrinkCardProps) {
  // Default to the middle volume when 3 options exist (e.g. 350 ml), otherwise first
  const [volIndex, setVolIndex] = useState(item.volumes.length >= 3 ? 1 : 0);
  const safeIndex = Math.min(volIndex, item.volumes.length - 1);
  const currentVol = item.volumes[safeIndex];
  const surcharge = plantMilkFilter ? (item.plantMilkSurcharge ?? 0) : 0;
  const displayPrice = currentVol.price + surcharge;
  const copy = UI_COPY[lang];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        type: "spring",
        stiffness: 340,
        damping: 28,
        delay: Math.min(index * 0.045, 0.25),
      }}
      whileHover={{ y: -3 }}
      className="group flex flex-col overflow-hidden rounded-[22px] border border-[#E6DFD3] bg-white shadow-[0_6px_22px_-16px_rgba(35,31,30,0.18)] transition-shadow duration-200 hover:shadow-[0_14px_30px_-16px_rgba(35,31,30,0.24)]"
    >
      {/* Photo */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE4D9]">
        <Image
          src={item.image}
          alt={item.name[lang]}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 380px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-106"
        />

        {/* Badges */}
        {item.badges && item.badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {item.badges.map((badge) => (
              <span
                key={badge}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] shadow-sm backdrop-blur-sm ${badgeStyles[badge]}`}
              >
                <SwapText swapKey={`${badge}-${lang}`}>
                  {copy.badges[badge]}
                </SwapText>
              </span>
            ))}
          </div>
        )}

        {/* Subtle plant-milk indicator when filter is active */}
        {plantMilkFilter && item.plantMilkAvailable && (
          <span
            title={copy.plantShort}
            className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#231F1E]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-[#F5F2EB] backdrop-blur-sm"
          >
            <Leaf className="h-3 w-3 text-[#C86D3B]" />
            <span>{surcharge > 0 ? `+${surcharge} MDL` : "Vegan"}</span>
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <SwapBlock swapKey={`${item.id}-name-${lang}`} className="min-w-0 flex-1">
              <h3 className="text-[16px] font-bold leading-snug tracking-[-0.01em] text-[#231F1E]">
                {item.name[lang]}
              </h3>
            </SwapBlock>

            {/* Monospace Kcal */}
            <AnimatePresence mode="wait">
              <motion.span
                key={`${item.id}-kcal-${safeIndex}`}
                initial={{ opacity: 0, y: -3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 3 }}
                transition={{ duration: 0.14 }}
                className="shrink-0 pt-0.5 font-mono text-[11.5px] text-[#6F6761]"
              >
                {currentVol.kcal} {copy.kcalUnit}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* 1-line flavor note */}
          <SwapBlock swapKey={`${item.id}-note-${lang}`} className="mt-1">
            <p className="truncate text-[13px] text-[#6F6761]">
              {item.note[lang]}
            </p>
          </SwapBlock>
        </div>

        {/* Bottom row: volume switcher + dynamic MDL price */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F1ECE2] pt-3.5">
          {item.volumes.length > 1 ? (
            <div
              role="group"
              aria-label={item.name[lang]}
              className="inline-flex items-center rounded-xl bg-[#F5F2EB] p-1"
            >
              {item.volumes.map((vol, idx) => {
                const active = idx === safeIndex;
                return (
                  <motion.button
                    key={vol.label.ru}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setVolIndex(idx)}
                    className={`relative z-10 min-h-[34px] cursor-pointer rounded-lg px-2.5 font-mono text-[11.5px] font-medium transition-colors ${
                      active
                        ? "text-[#F5F2EB]"
                        : "text-[#6F6761] hover:text-[#231F1E]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`vol-${item.id}`}
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg bg-[#231F1E]"
                      />
                    )}
                    {vol.label[lang]}
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <span className="inline-flex min-h-[34px] items-center rounded-xl bg-[#F5F2EB] px-3 font-mono text-[12px] font-medium text-[#6F6761]">
              {currentVol.label[lang]}
            </span>
          )}

          <div className="shrink-0 text-right">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${item.id}-price-${safeIndex}-${surcharge}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="font-mono text-[18px] font-bold tracking-[-0.02em] text-[#231F1E]"
              >
                {displayPrice}{" "}
                <span className="text-[12px] font-semibold text-[#C86D3B]">
                  MDL
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
