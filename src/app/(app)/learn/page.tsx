"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck, Clock3, Search, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LESSONS, TOPIC_CATEGORIES } from "@/data/lessons";
import type { TopicCategory } from "@/types";
import { TopicIllustration } from "@/components/ui/TopicIllustration";

export default function LearnCatalogPage() {
  const { progress } = useApp();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory | "all">("all");

  const filteredLessons = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LESSONS.filter((lesson) => {
      const matchesCat =
        selectedCategory === "all" || lesson.category === selectedCategory;
      const matchesQuery =
        !q ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.subtitle.toLowerCase().includes(q) ||
        lesson.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  return (
    <main className="page-container pt-6 pb-4 space-y-6 safe-top lg:pt-8">
      <header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-tight text-ink-900 lg:text-[30px]">
            Katalog Materi
          </h1>
          <p className="mt-1.5 text-sm text-ink-700">
            Empat fondasi utama Ilmu Komputer dalam modul singkat dan terarah.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-[320px]">
          <label htmlFor="learn-search" className="sr-only">
            Cari materi pembelajaran
          </label>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            id="learn-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari biner, RAM, algoritma, variabel..."
            className="h-12 w-full rounded-2xl border border-line bg-surface pl-11 pr-10 text-sm text-ink-900 shadow-card placeholder:text-ink-500 focus:border-primary-500 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Hapus pencarian"
              className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-500 hover:bg-surface-subtle"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      {/* Category Chips */}
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-7 sm:px-7 lg:mx-0 lg:px-0">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
            selectedCategory === "all"
              ? "bg-primary-500 text-white shadow-sm"
              : "border border-line bg-surface text-ink-700 hover:border-primary-500/30"
          }`}
        >
          Semua ({LESSONS.length})
        </button>
        {TOPIC_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
              selectedCategory === cat.id
                ? "bg-primary-500 text-white shadow-sm"
                : "border border-line bg-surface text-ink-700 hover:border-primary-500/30"
            }`}
          >
            {cat.shortLabel}
          </button>
        ))}
      </div>

      {/* Four Category Overview Cards when not searching */}
      {!query && selectedCategory === "all" && (
        <section
          aria-label="Kategori topik"
          className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-4"
        >
          {TOPIC_CATEGORIES.map((cat) => {
            const catLessons = LESSONS.filter((l) => l.category === cat.id);
            const doneCount = catLessons.filter((l) =>
              progress.completedLessons.includes(l.slug)
            ).length;
            const pct = Math.round((doneCount / catLessons.length) * 100);

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className="flex flex-col items-start rounded-[22px] border border-line bg-surface p-4 text-left shadow-card transition hover:-translate-y-0.5 hover:border-primary-500/35 active:scale-[0.98]"
              >
                <TopicIllustration category={cat.id} className="h-12 w-12" />
                <h2 className="mt-3.5 text-[15px] font-bold text-ink-900 leading-snug">
                  {cat.shortLabel}
                </h2>
                <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-ink-500">
                  {cat.description}
                </p>
                <div className="mt-4 w-full">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-ink-500 tabular-nums">
                    <span>
                      {doneCount}/{catLessons.length} selesai
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      )}

      {/* Lessons list */}
      <section aria-label="Daftar materi" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[17px] font-bold text-ink-900">
            {selectedCategory === "all"
              ? "Semua Modul Belajar"
              : TOPIC_CATEGORIES.find((c) => c.id === selectedCategory)?.label}
          </h2>
          <span className="text-xs font-semibold text-ink-500 tabular-nums">
            {filteredLessons.length} materi
          </span>
        </div>

        {filteredLessons.length === 0 ? (
          <div className="rounded-[22px] border border-dashed border-line bg-surface p-7 text-center">
            <p className="text-sm font-bold text-ink-900">Materi tidak ditemukan</p>
            <p className="mt-1.5 text-xs text-ink-500">
              Coba kata kunci lain seperti &ldquo;biner&rdquo;, &ldquo;RAM&rdquo;, atau reset filter kategori.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="mt-4 min-h-[42px] rounded-xl bg-primary-50 px-4 text-xs font-bold text-primary-700"
            >
              Tampilkan Semua Materi
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:gap-4">
            {filteredLessons.map((lesson) => {
              const done = progress.completedLessons.includes(lesson.slug);
              return (
                <Link
                  key={lesson.slug}
                  href={`/learn/${lesson.slug}`}
                  className="flex items-center gap-4 rounded-[22px] border border-line bg-surface p-4 shadow-card transition hover:border-primary-500/35 active:scale-[0.99]"
                >
                  <TopicIllustration
                    category={lesson.category}
                    className="h-14 w-14 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold text-primary-600">
                        {lesson.categoryLabel}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10.5px] font-bold text-teal-500">
                          <CircleCheck className="h-3 w-3" />
                          Selesai
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-[15px] font-bold text-ink-900 leading-snug">
                      {lesson.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-xs text-ink-500">
                      <Clock3 className="h-3.5 w-3.5" />
                      {lesson.durationMinutes} mnt · {lesson.difficulty} · +{lesson.points} poin
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-500" />
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
