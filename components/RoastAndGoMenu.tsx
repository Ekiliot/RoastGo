"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  Leaf,
  MapPin,
  MessageSquarePlus,
  RotateCcw,
} from "lucide-react";
import { RoastLogo } from "./RoastLogo";
import {
  CATEGORIES,
  CategoryKey,
  Language,
  MENU_ITEMS,
  UI_COPY,
} from "@/data/menu";
import { DrinkCard } from "./DrinkCard";
import { AddonsSection } from "./AddonsSection";
import { LocationsModal } from "./LocationsModal";
import { ReviewModal } from "./ReviewModal";
import { SwapBlock, SwapText } from "./Swap";

export function RoastAndGoMenu() {
  const [lang, setLang] = useState<Language>("ru");
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("classic");
  const [plantMilkOnly, setPlantMilkOnly] = useState(false);
  const [locationsOpen, setLocationsOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);

  const copy = UI_COPY[lang];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (plantMilkOnly && !item.plantMilkAvailable) return false;
      return true;
    });
  }, [activeCategory, plantMilkOnly]);

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#231F1E]">
      {/* 1. Sticky Craft Header */}
      <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#F5F2EB]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          {/* Brand Logo */}
          <div className="flex shrink-0 items-center gap-2">
            <motion.span
              whileHover={{ rotate: -4, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 380, damping: 22 }}
              className="inline-flex shrink-0 shadow-sm"
            >
              <RoastLogo className="h-8 w-8 sm:h-10 sm:w-10" />
            </motion.span>
            <div className="leading-none">
              <span className="block whitespace-nowrap text-[14px] font-extrabold tracking-[0.05em] text-[#231F1E] sm:text-[17px]">
                ROAST &amp; GO
              </span>
              <span className="mt-0.5 hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-[#6F6761] sm:block">
                Specialty Coffee Bar
              </span>
            </div>
          </div>

          {/* Right controls: RU|RO + Наши точки */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-xl border border-[#E6DFD3] bg-white p-0.5"
            >
              {(["ru", "ro"] as const).map((code) => {
                const active = lang === code;
                return (
                  <motion.button
                    key={code}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setLang(code)}
                    className={`relative z-10 min-h-[36px] min-w-[34px] cursor-pointer rounded-lg px-2 font-mono text-[11.5px] font-semibold uppercase transition-colors sm:min-h-[38px] sm:min-w-[40px] sm:px-2.5 sm:text-[12px] ${
                      active
                        ? "text-[#F5F2EB]"
                        : "text-[#6F6761] hover:text-[#231F1E]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="roastLangPill"
                        transition={{
                          type: "spring",
                          stiffness: 460,
                          damping: 34,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg bg-[#231F1E]"
                      />
                    )}
                    {code}
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setLocationsOpen(true)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#231F1E] px-3 text-[12px] font-semibold text-[#F5F2EB] transition-colors hover:bg-[#3A3432] sm:min-h-[42px] sm:px-4 sm:text-[13px]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C86D3B]" />
              <SwapText swapKey={`loc-${lang}`}>{copy.locationsBtn}</SwapText>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Compact Craft Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-6 pb-4 sm:px-6 lg:pt-8 lg:pb-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SwapBlock swapKey={`hero-l-${lang}`}>
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#C86D3B]">
              {copy.heroEyebrow}
            </p>
            <h1 className="mt-1.5 max-w-xl text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#231F1E] sm:text-[36px] lg:text-[42px]">
              {copy.heroTitle}
            </h1>
          </SwapBlock>
          <SwapBlock swapKey={`hero-r-${lang}`} className="max-w-md lg:text-right">
            <p className="text-[13.5px] leading-relaxed text-[#6F6761] lg:text-[14px]">
              {copy.heroSubtitle}
            </p>
          </SwapBlock>
        </div>
      </section>

      {/* 2. Sticky Category Strip + Plant-Based Milk Filter */}
      <div className="sticky top-[63px] z-30 border-y border-[#E6DFD3] bg-[#F5F2EB]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          {/* Horizontal scrollable category tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 lg:pb-0"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <motion.button
                  key={cat.key}
                  role="tab"
                  aria-selected={isActive}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative z-10 min-h-[42px] shrink-0 cursor-pointer rounded-xl px-4 text-[13.5px] font-semibold transition-colors ${
                    isActive
                      ? "text-[#F5F2EB]"
                      : "border border-[#E6DFD3] bg-white text-[#231F1E] hover:border-[#C86D3B]/60"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="roastCategoryPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#231F1E]"
                    />
                  )}
                  <SwapText swapKey={`${cat.key}-${lang}`}>
                    {cat.label[lang]}
                  </SwapText>
                </motion.button>
              );
            })}
          </div>

          {/* Plant-based milk filter toggle */}
          <div className="flex items-center justify-between gap-2 lg:shrink-0">
            <motion.button
              type="button"
              role="switch"
              aria-checked={plantMilkOnly}
              whileTap={{ scale: 0.97 }}
              onClick={() => setPlantMilkOnly((prev) => !prev)}
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border px-3 text-[12px] font-semibold transition-colors sm:min-h-[42px] sm:gap-2.5 sm:px-3.5 sm:text-[13px] ${
                plantMilkOnly
                  ? "border-[#C86D3B] bg-[#C86D3B]/12 text-[#231F1E]"
                  : "border-[#E6DFD3] bg-white text-[#6F6761] hover:border-[#231F1E]/30 hover:text-[#231F1E]"
              }`}
            >
              <Leaf
                className={`h-3.5 w-3.5 shrink-0 transition-colors sm:h-4 sm:w-4 ${
                  plantMilkOnly ? "text-[#C86D3B]" : "text-[#6F6761]"
                }`}
              />
              <SwapText swapKey={`plant-${lang}`}>{copy.plantShort}</SwapText>
              <span
                className={`whitespace-nowrap font-mono text-[11px] font-semibold transition-colors sm:text-[11.5px] ${
                  plantMilkOnly ? "text-[#C86D3B]" : "text-[#6F6761]/80"
                }`}
              >
                +15 MDL
              </span>
              <span
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                  plantMilkOnly ? "bg-[#C86D3B]" : "bg-[#E6DFD3]"
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  className={`h-4 w-4 rounded-full bg-white shadow-sm ${
                    plantMilkOnly ? "ml-auto" : "ml-0"
                  }`}
                />
              </span>
            </motion.button>

            <span className="shrink-0 whitespace-nowrap font-mono text-[11.5px] text-[#6F6761] lg:hidden">
              {filteredItems.length} {copy.itemsCount}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content: 3. Drink Cards + 4. Build Your Drink (Sticky Sidebar on Desktop) */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-7 lg:py-8">
        {/* Drinks Grid */}
        <section
          aria-label="Drinks list"
          className="lg:col-span-8"
        >
          <AnimatePresence mode="wait">
            {filteredItems.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${plantMilkOnly}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {filteredItems.map((item, idx) => (
                  <DrinkCard
                    key={item.id}
                    item={item}
                    lang={lang}
                    index={idx}
                    plantMilkFilter={plantMilkOnly}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center rounded-[24px] border border-[#E6DFD3] bg-white px-6 py-12 text-center"
              >
                <Leaf className="h-8 w-8 text-[#C86D3B]" />
                <p className="mt-3 text-[15px] font-semibold text-[#231F1E]">
                  {copy.emptyState}
                </p>
                <button
                  type="button"
                  onClick={() => setPlantMilkOnly(false)}
                  className="mt-4 inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#231F1E] px-4 text-[13px] font-semibold text-[#F5F2EB] transition-colors hover:bg-[#3A3432]"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#C86D3B]" />
                  {copy.showAllBtn}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* 4. Build Your Drink (Add-ons) */}
        <aside className="mt-7 lg:sticky lg:top-[152px] lg:col-span-4 lg:mt-0">
          <AddonsSection lang={lang} />
        </aside>
      </main>

      {/* 5. Footer */}
      <footer className="mt-8 border-t border-[#E6DFD3] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-7 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <RoastLogo className="h-10 w-10 shrink-0" />
            <div>
              <p className="text-[15px] font-extrabold tracking-[0.06em] text-[#231F1E]">
                ROAST &amp; GO
              </p>
              <div className="mt-1 flex items-center gap-2 font-mono text-[12.5px] text-[#6F6761]">
                <Clock className="h-3.5 w-3.5 text-[#C86D3B]" />
                <SwapText swapKey={`hrs-${lang}`}>
                  {copy.footerHoursLabel}: {copy.footerHours}
                </SwapText>
              </div>
              <p className="mt-0.5 text-[12px] text-[#6F6761]/80">
                {copy.footerNote}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://instagram.com/roastandgo.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E6DFD3] bg-[#F5F2EB] px-4 text-[13px] font-semibold text-[#231F1E] transition-colors hover:border-[#231F1E]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 text-[#C86D3B]"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>{copy.footerInstagram}</span>
            </a>

            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setReviewOpen(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#231F1E] px-4 text-[13px] font-semibold text-[#F5F2EB] transition-colors hover:bg-[#3A3432]"
            >
              <MessageSquarePlus className="h-4 w-4 text-[#C86D3B]" />
              <SwapText swapKey={`rev-${lang}`}>{copy.footerReview}</SwapText>
            </motion.button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LocationsModal
        open={locationsOpen}
        onClose={() => setLocationsOpen(false)}
        lang={lang}
      />
      <ReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        lang={lang}
      />
    </div>
  );
}
