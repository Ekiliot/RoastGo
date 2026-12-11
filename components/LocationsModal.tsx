"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, X } from "lucide-react";
import { Language, LOCATIONS, UI_COPY } from "@/data/menu";

interface LocationsModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export function LocationsModal({ open, onClose, lang }: LocationsModalProps) {
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="locations-modal-title"
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#231F1E]/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-[28px] border border-[#E6DFD3] bg-[#F5F2EB] p-5 shadow-2xl sm:rounded-[28px] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="locations-modal-title"
                  className="text-[20px] font-extrabold tracking-[-0.02em] text-[#231F1E]"
                >
                  {copy.locationsModalTitle}
                </h2>
                <p className="mt-1 text-[13px] text-[#6F6761]">
                  {copy.locationsModalSubtitle}
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label={copy.close}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E6DFD3] bg-white text-[#231F1E] transition-colors hover:border-[#231F1E]"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="mt-5 space-y-3">
              {LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  className="rounded-2xl border border-[#E6DFD3] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F2EB] px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C86D3B]">
                        <MapPin className="h-3 w-3" />
                        {loc.district[lang]}
                      </span>
                      <p className="mt-2 text-[15px] font-bold text-[#231F1E]">
                        {loc.address}
                      </p>
                      <p className="mt-0.5 text-[12.5px] text-[#6F6761]">
                        {loc.note[lang]}
                      </p>
                    </div>

                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl bg-[#231F1E] px-3 text-[12px] font-semibold text-[#F5F2EB] transition-colors hover:bg-[#3A3432]"
                    >
                      <span>{copy.openMaps}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#C86D3B]" />
                    </a>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 border-t border-[#F1ECE2] pt-2.5 font-mono text-[12px] text-[#6F6761]">
                    <Clock className="h-3.5 w-3.5 text-[#C86D3B]" />
                    <span>{loc.hours[lang]}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
