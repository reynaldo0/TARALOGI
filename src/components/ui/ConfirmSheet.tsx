"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

type ConfirmSheetProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onClose: () => void;
};

export function ConfirmSheet({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "Batal",
  destructive = false,
  onConfirm,
  onClose,
}: ConfirmSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-sheet-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink-900/45 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative z-10 w-full max-w-[430px] rounded-t-[28px] border-t border-line bg-surface px-5 pt-3 pb-7 shadow-sheet safe-bottom"
          >
            <div className="mx-auto mb-4 h-1.5 w-11 rounded-full bg-line" />
            <div className="flex items-start justify-between gap-3">
              <h2 id="confirm-sheet-title" className="text-lg font-bold text-ink-900">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-subtle text-ink-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">{description}</p>
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onConfirm}
                className={`min-h-[48px] w-full rounded-2xl px-4 text-sm font-bold text-white transition active:scale-[0.98] ${
                  destructive
                    ? "bg-rose-500 hover:bg-rose-500/90"
                    : "bg-primary-500 hover:bg-primary-600"
                }`}
              >
                {confirmLabel}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] w-full rounded-2xl bg-surface-subtle px-4 text-sm font-semibold text-ink-700 transition active:scale-[0.98]"
              >
                {cancelLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
