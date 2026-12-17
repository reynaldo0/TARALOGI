"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck, AlertTriangle, Info, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function ToastBanner() {
  const { toast, dismissToast } = useApp();

  return (
    <div className="pointer-events-none fixed top-3 left-1/2 z-50 w-[calc(100%-28px)] max-w-[400px] -translate-x-1/2 safe-top">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            role="status"
            aria-live="polite"
            className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-line bg-surface/95 px-4 py-3 shadow-floating backdrop-blur-md"
          >
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                toast.tone === "error"
                  ? "bg-rose-50 text-rose-500"
                  : toast.tone === "info"
                  ? "bg-primary-50 text-primary-500"
                  : "bg-teal-50 text-teal-500"
              }`}
            >
              {toast.tone === "error" ? (
                <AlertTriangle className="h-4 w-4" />
              ) : toast.tone === "info" ? (
                <Info className="h-4 w-4" />
              ) : (
                <CircleCheck className="h-4 w-4" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink-900 leading-snug">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs text-ink-500 leading-relaxed">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Tutup notifikasi"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ink-500 hover:bg-surface-subtle hover:text-ink-900"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
