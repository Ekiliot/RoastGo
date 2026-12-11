"use client";

import { FormEvent, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Star, X } from "lucide-react";
import { Language, UI_COPY } from "@/data/menu";

interface ReviewModalProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
}

export function ReviewModal({ open, onClose, lang }: ReviewModalProps) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);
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

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setText("");
      setRating(5);
    }, 250);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#231F1E]/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-t-[28px] border border-[#E6DFD3] bg-[#F5F2EB] p-5 shadow-2xl sm:rounded-[28px] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="review-modal-title"
                  className="text-[20px] font-extrabold tracking-[-0.02em] text-[#231F1E]"
                >
                  {copy.reviewModalTitle}
                </h2>
                <p className="mt-1 text-[13px] text-[#6F6761]">
                  {copy.reviewModalSubtitle}
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                onClick={handleClose}
                aria-label={copy.close}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E6DFD3] bg-white text-[#231F1E]"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 flex flex-col items-center rounded-2xl border border-[#E6DFD3] bg-white px-5 py-8 text-center"
              >
                <CheckCircle2 className="h-10 w-10 text-[#C86D3B]" />
                <p className="mt-3 text-[18px] font-bold text-[#231F1E]">
                  {copy.reviewThanksTitle}
                </p>
                <p className="mt-1 text-[13.5px] text-[#6F6761]">
                  {copy.reviewThanksBody}
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#E6DFD3] bg-white py-3.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      type="button"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setRating(star)}
                      aria-label={`${star} / 5`}
                      className="cursor-pointer p-1"
                    >
                      <Star
                        className={`h-7 w-7 transition-colors ${
                          star <= rating
                            ? "fill-[#C86D3B] text-[#C86D3B]"
                            : "text-[#E6DFD3]"
                        }`}
                      />
                    </motion.button>
                  ))}
                </div>

                <textarea
                  rows={3}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={copy.reviewPlaceholder}
                  className="w-full resize-none rounded-2xl border border-[#E6DFD3] bg-white p-3.5 text-[14px] text-[#231F1E] placeholder:text-[#6F6761]/70 focus:border-[#231F1E] focus:outline-none"
                />

                <motion.button
                  type="submit"
                  whileTap={{ scale: 0.98 }}
                  className="min-h-[48px] w-full cursor-pointer rounded-2xl bg-[#231F1E] px-5 text-[14px] font-semibold text-[#F5F2EB] transition-colors hover:bg-[#3A3432]"
                >
                  {copy.reviewSubmit}
                </motion.button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
