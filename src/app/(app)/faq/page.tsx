"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Search, Sparkles, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { FAQ_CATEGORIES, FAQS } from "@/data/faqs";
import type { FaqCategory } from "@/types";
import { AppHeader } from "@/components/app-shell/AppHeader";

export default function FaqPage() {
  const { setChatbotOpen } = useApp();
  const [query, setQuery] = useState("");
  const [selectedCat, setSelectedCat] = useState<FaqCategory | "all">("all");
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((item) => {
      const catOk = selectedCat === "all" || item.category === selectedCat;
      const qOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [query, selectedCat]);

  return (
    <main className="flex flex-1 flex-col">
      <AppHeader
        title="Pertanyaan Umum (FAQ)"
        subtitle="6 kategori informasi & panduan"
        backHref="/help"
      />

      <div className="page-container pt-2 pb-4">
        <div className="mx-auto max-w-[820px] space-y-5">
          {/* Search */}
          <div className="relative">
            <label htmlFor="faq-search" className="sr-only">
              Cari pertanyaan FAQ
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari topik, misal: RAM, kamera, poin, swipe..."
              className="h-12 w-full rounded-2xl border border-line bg-surface pl-11 pr-10 text-sm text-ink-900 shadow-card placeholder:text-ink-500 focus:border-primary-500 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-500"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* 6 Category Chips */}
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-7 sm:px-7 lg:mx-0 lg:px-0">
            <button
              type="button"
              onClick={() => setSelectedCat("all")}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                selectedCat === "all"
                  ? "bg-primary-500 text-white"
                  : "border border-line bg-surface text-ink-700"
              }`}
            >
              Semua ({FAQS.length})
            </button>
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                  selectedCat === cat.id
                    ? "bg-primary-500 text-white"
                    : "border border-line bg-surface text-ink-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Accordion List */}
          {filteredFaqs.length === 0 ? (
            <div className="rounded-[24px] border border-dashed border-line bg-surface p-7 text-center">
              <p className="text-sm font-bold text-ink-900">
                Jawaban belum ditemukan di FAQ
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                Tidak menemukan kata &ldquo;{query}&rdquo;? Kamu bisa mereset pencarian atau
                bertanya langsung pada Asisten Belajar Taralogi.
              </p>
              <div className="mt-4 flex flex-col justify-center gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setChatbotOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-primary-500 px-5 text-xs font-bold text-white"
                >
                  <Sparkles className="h-4 w-4" />
                  Tanya Asisten Belajar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCat("all");
                  }}
                  className="min-h-[44px] rounded-xl bg-surface-subtle px-5 text-xs font-bold text-ink-700"
                >
                  Reset Pencarian
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-[20px] border border-line bg-surface shadow-card"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-3 px-5 py-4 text-left"
                    >
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-primary-600">
                          {faq.categoryLabel}
                        </span>
                        <p className="mt-0.5 text-sm font-bold text-ink-900 leading-snug sm:text-[15px]">
                          {faq.question}
                        </p>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-ink-500 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-primary-500" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-line/70 px-5 pt-3.5 pb-4">
                            <p className="text-xs leading-relaxed text-ink-700 sm:text-[13.5px]">
                              {faq.answer}
                            </p>
                            {faq.relatedHref && faq.relatedLabel && (
                              <Link
                                href={faq.relatedHref}
                                className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-primary-50 px-3.5 py-2 text-xs font-bold text-primary-700"
                              >
                                {faq.relatedLabel}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          {/* Chatbot Handoff */}
          <section className="rounded-[24px] border border-primary-500/20 bg-primary-50 p-5 sm:flex sm:items-center sm:justify-between sm:gap-4">
            <div>
              <p className="text-sm font-bold text-ink-900">Masih ada pertanyaan lain?</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-700">
                Gunakan Asisten Belajar Taralogi untuk panduan cepat dan tautan fitur yang relevan.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChatbotOpen(true)}
              className="mt-3.5 inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-primary-500 px-4 text-xs font-bold text-white sm:mt-0"
            >
              <Sparkles className="h-4 w-4" />
              Buka Asisten Belajar
            </button>
          </section>
        </div>
      </div>
    </main>
  );
}
