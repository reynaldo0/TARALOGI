"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Calculator,
  CircleCheck,
  CircleHelp,
  Clock3,
  Cuboid,
  Flame,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LESSONS, getLessonBySlug } from "@/data/lessons";
import { CHALLENGES } from "@/data/challenges";
import { formatRelativeTime } from "@/lib/validation";
import { CardWaveAccent } from "@/components/ui/Waves";
import { TopicIllustration } from "@/components/ui/TopicIllustration";

const FEATURE_SHORTCUTS = [
  {
    href: "/simulator",
    title: "Simulator",
    subtitle: "Konversi & RAM",
    icon: Calculator,
    bg: "bg-primary-50",
    color: "text-primary-600",
  },
  {
    href: "/ar",
    title: "Visual 3D",
    subtitle: "Arsitektur & AR",
    icon: Cuboid,
    bg: "bg-teal-50",
    color: "text-teal-500",
  },
  {
    href: "/challenge",
    title: "Challenge",
    subtitle: "Uji logika & skor",
    icon: Brain,
    bg: "bg-amber-50",
    color: "text-amber-500",
  },
  {
    href: "/quick-learn",
    title: "Quick Learn",
    subtitle: "Kartu swipe 2 mnt",
    icon: Zap,
    bg: "bg-rose-50",
    color: "text-rose-500",
  },
] as const;

export default function HomePage() {
  const { user, progress } = useApp();

  const firstName = user?.name.split(" ")[0] ?? "Mahasiswa";
  const initials = (user?.name ?? "T")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const totalItems = LESSONS.length + CHALLENGES.length;
  const completedItems =
    progress.completedLessons.length + progress.completedChallenges.length;
  const overallPercent = Math.round((completedItems / totalItems) * 100);

  const nextLesson =
    LESSONS.find((l) => !progress.completedLessons.includes(l.slug)) ??
    getLessonBySlug(progress.lastLessonSlug ?? "") ??
    LESSONS[0];

  const recommendedLesson =
    LESSONS.find(
      (l) => l.slug !== nextLesson.slug && !progress.completedLessons.includes(l.slug)
    ) ?? LESSONS[LESSONS.length - 1];

  return (
    <main className="page-container pt-6 pb-4 space-y-6 safe-top lg:pt-8 lg:space-y-8">
      {/* Greeting row */}
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <Link
            href="/profile"
            aria-label="Buka profil"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-sm font-extrabold text-white shadow-card lg:hidden"
          >
            {initials}
          </Link>
          <div className="min-w-0">
            <p className="text-xs font-semibold text-ink-500 lg:text-sm">
              Halo, {firstName}
            </p>
            <h1 className="truncate text-[21px] font-extrabold tracking-tight text-ink-900 lg:text-[28px]">
              Siap belajar hari ini?
            </h1>
          </div>
        </div>

        <Link
          href="/help"
          aria-label="Pusat Bantuan"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-ink-700 shadow-card transition hover:border-primary-500/30 active:scale-95"
        >
          <CircleHelp className="h-5 w-5" />
        </Link>
      </header>

      {/* Main Responsive Grid */}
      <div className="space-y-6 lg:grid lg:grid-cols-12 lg:gap-7 lg:space-y-0">
        {/* Left Primary Column */}
        <div className="space-y-6 lg:col-span-7 lg:space-y-7">
          {/* Compact stats strip */}
          <section aria-label="Ringkasan progres" className="grid grid-cols-3 gap-3">
            <div className="rounded-[20px] border border-line bg-surface p-3.5 shadow-card sm:p-4">
              <div className="flex items-center gap-1.5 text-amber-500">
                <Trophy className="h-4 w-4 shrink-0" />
                <span className="text-[11.5px] font-semibold text-ink-500">Poin</span>
              </div>
              <p className="mt-1.5 text-xl font-extrabold text-ink-900 tabular-nums">
                {progress.totalPoints}
              </p>
            </div>

            <div className="rounded-[20px] border border-line bg-surface p-3.5 shadow-card sm:p-4">
              <div className="flex items-center gap-1.5 text-teal-500">
                <CircleCheck className="h-4 w-4 shrink-0" />
                <span className="text-[11.5px] font-semibold text-ink-500">Materi</span>
              </div>
              <p className="mt-1.5 text-xl font-extrabold text-ink-900 tabular-nums">
                {progress.completedLessons.length}/{LESSONS.length}
              </p>
            </div>

            <div className="rounded-[20px] border border-line bg-surface p-3.5 shadow-card sm:p-4">
              <div className="flex items-center gap-1.5 text-primary-500">
                <Flame className="h-4 w-4 shrink-0" />
                <span className="text-[11.5px] font-semibold text-ink-500">Streak</span>
              </div>
              <p className="mt-1.5 text-xl font-extrabold text-ink-900 tabular-nums">
                {progress.streak} hari
              </p>
            </div>
          </section>

          {/* Continue Learning Hero Card with Wave */}
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#635BFF] via-[#534AE6] to-[#3F36C5] p-6 text-white shadow-[0_14px_34px_rgba(99,91,255,0.28)]"
          >
            <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-28 w-full" />

            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/18 px-3 py-1 text-[11.5px] font-bold">
                  <Sparkles className="h-3.5 w-3.5" />
                  Lanjutkan Belajar
                </span>
                <span className="text-xs font-bold tabular-nums text-white/90">
                  {overallPercent}% selesai
                </span>
              </div>

              <h2 className="mt-4 text-[22px] leading-snug font-extrabold lg:text-[24px]">
                {nextLesson.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-[13px]">
                {nextLesson.categoryLabel} · {nextLesson.durationMinutes} menit · +
                {nextLesson.points} poin
              </p>

              {/* Progress track */}
              <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-teal-500 transition-all duration-500"
                  style={{ width: `${Math.max(8, overallPercent)}%` }}
                />
              </div>

              <Link
                href={`/learn/${nextLesson.slug}`}
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 text-sm font-bold text-primary-700 shadow-sm transition hover:bg-primary-50 active:scale-[0.98] sm:w-auto sm:px-6"
              >
                Lanjutkan Materi
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.section>

          {/* Four Core Feature Shortcuts */}
          <section aria-labelledby="shortcuts-heading">
            <div className="mb-3.5 flex items-center justify-between">
              <h2 id="shortcuts-heading" className="text-[17px] font-bold text-ink-900">
                Fitur Praktik Utama
              </h2>
              <Link href="/simulator" className="text-xs font-bold text-primary-600 hover:underline">
                Lihat semua
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {FEATURE_SHORTCUTS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group rounded-[22px] border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary-500/35 active:scale-[0.98]"
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.bg} ${item.color}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-3.5 text-[15px] font-bold text-ink-900">{item.title}</p>
                    <p className="mt-0.5 text-xs text-ink-500">{item.subtitle}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Secondary Column */}
        <div className="space-y-6 lg:col-span-5 lg:space-y-7">
          {/* Recommended Lesson */}
          <section aria-labelledby="rec-heading">
            <div className="mb-3.5 flex items-center justify-between">
              <h2 id="rec-heading" className="text-[17px] font-bold text-ink-900">
                Rekomendasi Untukmu
              </h2>
              <Link href="/learn" className="text-xs font-bold text-primary-600 hover:underline">
                Katalog
              </Link>
            </div>

            <Link
              href={`/learn/${recommendedLesson.slug}`}
              className="flex items-center gap-4 rounded-[22px] border border-line bg-surface p-4 shadow-card transition hover:border-primary-500/35 active:scale-[0.99]"
            >
              <TopicIllustration
                category={recommendedLesson.category}
                className="h-14 w-14 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold text-primary-600">
                  {recommendedLesson.categoryLabel}
                </span>
                <h3 className="mt-0.5 truncate text-[15px] font-bold text-ink-900">
                  {recommendedLesson.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-500">
                  <Clock3 className="h-3.5 w-3.5" />
                  {recommendedLesson.durationMinutes} menit · {recommendedLesson.difficulty}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-ink-500" />
            </Link>
          </section>

          {/* Recent Activity */}
          <section aria-labelledby="activity-heading">
            <h2 id="activity-heading" className="mb-3.5 text-[17px] font-bold text-ink-900">
              Aktivitas Terakhir
            </h2>

            {progress.recentActivity.length === 0 ? (
              <div className="rounded-[22px] border border-dashed border-line bg-surface p-6 text-center">
                <p className="text-sm font-semibold text-ink-900">Belum ada aktivitas tercatat</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
                  Coba satu simulasi atau selesaikan materi pertamamu untuk mulai mengumpulkan poin.
                </p>
                <Link
                  href="/simulator/number-conversion"
                  className="mt-4 inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-primary-50 px-4 text-xs font-bold text-primary-700"
                >
                  Coba Simulator Sekarang
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {progress.recentActivity.slice(0, 5).map((act) => (
                  <div
                    key={act.id}
                    className="flex items-center justify-between gap-3 rounded-[20px] border border-line bg-surface px-4 py-3.5 shadow-card"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink-900">{act.title}</p>
                      <p className="mt-0.5 truncate text-xs text-ink-500">
                        {act.subtitle} · {formatRelativeTime(act.createdAt)}
                      </p>
                    </div>
                    {act.points && (
                      <span className="shrink-0 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-500 tabular-nums">
                        +{act.points}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
