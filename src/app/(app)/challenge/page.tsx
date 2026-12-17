"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  CircleCheck,
  Clock3,
  Trophy,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CHALLENGE_CATEGORIES, CHALLENGES } from "@/data/challenges";
import type { ChallengeCategory, ChallengeDifficulty } from "@/types";
import { AppHeader } from "@/components/app-shell/AppHeader";
import { CardWaveAccent } from "@/components/ui/Waves";

const DIFFICULTIES: { id: ChallengeDifficulty | "all"; label: string }[] = [
  { id: "all", label: "Semua Level" },
  { id: "mudah", label: "Mudah" },
  { id: "menengah", label: "Menengah" },
  { id: "sulit", label: "Sulit" },
];

export default function ChallengeHubPage() {
  const { progress } = useApp();
  const [selectedCat, setSelectedCat] = useState<ChallengeCategory | "all">("all");
  const [selectedDiff, setSelectedDiff] = useState<ChallengeDifficulty | "all">("all");

  const filtered = useMemo(() => {
    return CHALLENGES.filter((c) => {
      const catOk = selectedCat === "all" || c.category === selectedCat;
      const diffOk = selectedDiff === "all" || c.difficulty === selectedDiff;
      return catOk && diffOk;
    });
  }, [selectedCat, selectedDiff]);

  const completedCount = progress.completedChallenges.length;
  const pct = Math.round((completedCount / CHALLENGES.length) * 100);

  return (
    <main className="flex flex-1 flex-col">
      <AppHeader
        title="Problem Solving Challenge"
        subtitle="Uji pemahaman & kumpulkan poin"
        backHref="/simulator"
        showHelp
      />

      <div className="page-container pt-2 pb-4 space-y-5">
        {/* Summary Hero */}
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#635BFF] to-[#483FD8] p-5 text-white shadow-card sm:p-6">
          <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-24 w-full" />
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-white/80">Progres Challenge</p>
              <p className="mt-1 text-2xl font-extrabold tabular-nums">
                {completedCount}/{CHALLENGES.length} Selesai
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18">
              <Trophy className="h-6 w-6 text-amber-300" />
            </div>
          </div>
          <div className="relative z-10 mt-4 h-2 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-teal-500 transition-all duration-500"
              style={{ width: `${Math.max(6, pct)}%` }}
            />
          </div>
          <p className="relative z-10 mt-2.5 text-xs font-medium text-white/85 tabular-nums">
            Total poin akunmu: {progress.totalPoints} poin
          </p>
        </section>

        {/* Category Filter */}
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
            Semua Kategori
          </button>
          {CHALLENGE_CATEGORIES.map((cat) => (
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

        {/* Difficulty Chips */}
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDiff(d.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedDiff === d.id
                  ? "bg-ink-900 text-surface"
                  : "border border-line bg-surface text-ink-700"
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* Challenge Cards */}
        <section aria-label="Daftar Challenge">
          {filtered.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-line bg-surface p-7 text-center">
              <p className="text-sm font-bold text-ink-900">Belum ada soal pada filter ini</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCat("all");
                  setSelectedDiff("all");
                }}
                className="mt-3 min-h-[42px] rounded-xl bg-primary-50 px-4 text-xs font-bold text-primary-700"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:gap-4">
              {filtered.map((item) => {
                const done = progress.completedChallenges.includes(item.id);
                const diffStyle =
                  item.difficulty === "mudah"
                    ? "bg-teal-50 text-teal-500"
                    : item.difficulty === "menengah"
                    ? "bg-amber-50 text-amber-500"
                    : "bg-rose-50 text-rose-500";

                return (
                  <Link
                    key={item.id}
                    href={`/challenge/${item.id}`}
                    className="flex items-center justify-between gap-3 rounded-[22px] border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary-500/35 active:scale-[0.99] sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-primary-50 px-2.5 py-0.5 text-[10.5px] font-bold text-primary-700">
                          {item.categoryLabel}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold capitalize ${diffStyle}`}
                        >
                          {item.difficulty}
                        </span>
                        {done && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 py-0.5 text-[10.5px] font-bold text-teal-500">
                            <CircleCheck className="h-3 w-3" />
                            Selesai
                          </span>
                        )}
                      </div>
                      <h2 className="mt-2 text-[15px] font-bold text-ink-900">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 flex items-center gap-3 text-xs text-ink-500">
                        <span className="inline-flex items-center gap-1">
                          <Clock3 className="h-3.5 w-3.5" /> {item.durationMinutes} mnt
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-primary-600 tabular-nums">
                          <Brain className="h-3.5 w-3.5" /> +{item.points} poin
                        </span>
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-ink-500" />
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
