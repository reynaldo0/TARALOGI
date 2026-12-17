"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowRight,
  CircleCheck,
  Clock3,
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getLessonBySlug } from "@/data/lessons";
import { AppHeader } from "@/components/app-shell/AppHeader";
import { ErrorCard } from "@/components/ui/ErrorCard";

export default function LessonDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { progress, completeLesson, setLastLessonSlug } = useApp();

  const slug = typeof params?.slug === "string" ? params.slug : "";
  const lesson = getLessonBySlug(slug);

  useEffect(() => {
    if (lesson) {
      setLastLessonSlug(lesson.slug);
    }
  }, [lesson, setLastLessonSlug]);

  if (!lesson) {
    return (
      <main className="flex flex-1 flex-col">
        <AppHeader title="Materi Tidak Ditemukan" backHref="/learn" />
        <div className="page-container pt-4">
          <div className="max-w-[560px]">
            <ErrorCard
              family="learning"
              title="Halaman materi tidak tersedia"
              whatHappened={`Kami tidak menemukan modul dengan alamat "${slug}".`}
              why="Tautan mungkin sudah berubah atau salah ketik."
              nextStep="Kembali ke Katalog Materi untuk memilih topik yang tersedia."
              recoveryLabel="Buka Katalog Materi"
              onRecover={() => router.push("/learn")}
            />
          </div>
        </div>
      </main>
    );
  }

  const isCompleted = progress.completedLessons.includes(lesson.slug);

  return (
    <main className="flex flex-1 flex-col">
      <AppHeader
        title={lesson.categoryLabel}
        subtitle={`${lesson.durationMinutes} menit · ${lesson.difficulty}`}
        backHref="/learn"
        showHelp
      />

      <article className="page-container pt-2 pb-6">
        <div className="mx-auto max-w-[780px] space-y-5 lg:space-y-6">
          {/* Title & meta */}
          <header className="rounded-[26px] border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-bold text-primary-700">
                {lesson.categoryLabel}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-surface-subtle px-3 py-1 text-[11px] font-semibold text-ink-700">
                <Clock3 className="h-3.5 w-3.5" />
                {lesson.durationMinutes} menit
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-500">
                  <CircleCheck className="h-3.5 w-3.5" />
                  Selesai
                </span>
              )}
            </div>

            <h1 className="mt-3.5 text-[24px] leading-tight font-extrabold text-ink-900 lg:text-[28px]">
              {lesson.title}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-700 sm:text-[15px]">
              {lesson.subtitle}
            </p>
          </header>

          {/* Objective callout */}
          <section className="rounded-[22px] border border-primary-500/20 bg-primary-50 p-4 sm:p-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-500 text-white">
                <Target className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-primary-700">Tujuan Belajar</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-700 sm:text-[13.5px]">
                  {lesson.objective}
                </p>
              </div>
            </div>
          </section>

          {/* Content Sections */}
          <div className="space-y-4">
            {lesson.sections.map((section, idx) => (
              <section
                key={section.heading}
                className="rounded-[22px] border border-line bg-surface p-5 shadow-card sm:p-6"
              >
                <span className="text-[11px] font-bold text-ink-500">
                  Bagian {idx + 1} dari {lesson.sections.length}
                </span>
                <h2 className="mt-1 text-[17px] font-bold text-ink-900 sm:text-[18px]">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-[14.5px] leading-[1.7] text-ink-700 sm:text-[15px]">
                  {section.body}
                </p>

                {section.code && (
                  <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#1A1E34] p-4 font-mono text-xs leading-relaxed text-[#E8ECFF] sm:text-[13px]">
                    <code>{section.code}</code>
                  </pre>
                )}

                {section.callout && (
                  <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-amber-50 p-4">
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                    <p className="text-xs leading-relaxed font-medium text-ink-700 sm:text-[13px]">
                      {section.callout}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Summary card */}
          <section className="rounded-[24px] border border-teal-500/25 bg-teal-50 p-5 sm:p-6">
            <div className="flex items-center gap-2 text-teal-500">
              <Sparkles className="h-4 w-4" />
              <h2 className="text-sm font-extrabold text-ink-900">Ringkasan Inti</h2>
            </div>
            <ul className="mt-3.5 space-y-2.5">
              {lesson.summary.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-700 sm:text-[13.5px]"
                >
                  <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Actions */}
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => completeLesson(lesson.slug, lesson.title, lesson.points)}
              className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-5 text-[15px] font-bold transition active:scale-[0.98] ${
                isCompleted
                  ? "border border-teal-500/30 bg-teal-50 text-teal-500"
                  : "bg-primary-500 text-white shadow-[0_10px_24px_rgba(99,91,255,0.28)] hover:bg-primary-600"
              }`}
            >
              <CircleCheck className="h-5 w-5" />
              {isCompleted
                ? "Materi Sudah Selesai"
                : `Tandai Selesai (+${lesson.points} Poin)`}
            </button>

            <Link
              href={lesson.relatedPractice.href}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-5 text-sm font-bold text-primary-700 shadow-card transition hover:bg-primary-50 active:scale-[0.98]"
            >
              {lesson.relatedPractice.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
