"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Lightbulb,
  MessageCircleQuestion,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { HELP_TOPICS } from "@/data/helpTopics";
import { AppHeader } from "@/components/app-shell/AppHeader";

export default function HelpSystemPage() {
  const { setChatbotOpen, resetCoachMarks } = useApp();
  const [query, setQuery] = useState("");

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_TOPICS;
    return HELP_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.steps.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <main className="flex flex-1 flex-col">
      <AppHeader
        title="Pusat Bantuan"
        subtitle="Panduan fitur & ulangi tutorial"
        backHref="/home"
      />

      <div className="page-container pt-2 pb-4 space-y-6">
        {/* Search */}
        <div className="relative max-w-[520px]">
          <label htmlFor="help-search" className="sr-only">
            Cari panduan bantuan
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            id="help-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari panduan simulator, kamera, swipe..."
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

        {/* Tutorial Replay & Quick Support Actions */}
        <section className="grid grid-cols-2 gap-3.5 sm:max-w-[520px]">
          <Link
            href="/onboarding"
            className="flex flex-col justify-between rounded-[22px] border border-primary-500/20 bg-primary-50 p-4 transition active:scale-[0.98]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500 text-white">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div className="mt-3.5">
              <p className="text-sm font-bold text-primary-700">Ulangi Tutorial</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-700">
                Putar panduan 3 langkah tanpa menghapus progres.
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={resetCoachMarks}
            className="flex flex-col justify-between rounded-[22px] border border-teal-500/25 bg-teal-50 p-4 text-left transition active:scale-[0.98]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500 text-white">
              <Lightbulb className="h-5 w-5" />
            </div>
            <div className="mt-3.5">
              <p className="text-sm font-bold text-ink-900">Tampilkan Tips</p>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-700">
                Munculkan lagi tips di Simulator, 3D &amp; Kilat.
              </p>
            </div>
          </button>
        </section>

        {/* Help Topics */}
        <section className="space-y-3.5" aria-label="Daftar topik panduan">
          <h2 className="text-[17px] font-bold text-ink-900">Panduan Fitur</h2>

          {filteredTopics.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-line bg-surface p-7 text-center">
              <p className="text-sm font-bold text-ink-900">Panduan tidak ditemukan</p>
              <p className="mt-1.5 text-xs text-ink-500">
                Coba cek halaman FAQ atau tanyakan langsung pada Asisten Belajar Taralogi.
              </p>
              <button
                type="button"
                onClick={() => setChatbotOpen(true)}
                className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-primary-500 px-4 text-xs font-bold text-white"
              >
                <Sparkles className="h-4 w-4" />
                Tanya Asisten Belajar
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:gap-4">
              {filteredTopics.map((topic) => (
                <article
                  key={topic.id}
                  className="flex flex-col justify-between rounded-[22px] border border-line bg-surface p-5 shadow-card"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                        <Compass className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-bold text-ink-900">{topic.title}</h3>
                        <p className="mt-0.5 text-xs text-ink-500">{topic.summary}</p>
                      </div>
                    </div>

                    <ol className="mt-3.5 space-y-2 pl-0.5">
                      {topic.steps.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-surface-subtle text-[10.5px] font-bold text-ink-700">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {topic.href && topic.actionLabel && (
                    <div className="mt-4">
                      <Link
                        href={topic.href}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-primary-50 px-3.5 py-2 text-xs font-bold text-primary-700 hover:bg-primary-100"
                      >
                        {topic.actionLabel}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Bottom Support Links */}
        <section className="grid grid-cols-1 gap-3 rounded-[24px] border border-line bg-surface p-4 shadow-card sm:grid-cols-2">
          <Link
            href="/faq"
            className="flex min-h-[50px] items-center justify-between rounded-2xl bg-canvas px-4 text-sm font-bold text-ink-900 transition hover:bg-surface-subtle"
          >
            <span className="flex items-center gap-2.5">
              <MessageCircleQuestion className="h-4 w-4 text-primary-500" />
              Lihat FAQ (6 Kategori)
            </span>
            <ArrowRight className="h-4 w-4 text-ink-500" />
          </Link>

          <button
            type="button"
            onClick={() => setChatbotOpen(true)}
            className="flex min-h-[50px] w-full items-center justify-between rounded-2xl bg-primary-500 px-4 text-sm font-bold text-white transition hover:bg-primary-600"
          >
            <span className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4" />
              Buka Asisten Belajar
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      </div>
    </main>
  );
}
