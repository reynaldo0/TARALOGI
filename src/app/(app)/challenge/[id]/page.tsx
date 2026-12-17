"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CircleCheck,
  CircleX,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CHALLENGES, getChallengeById } from "@/data/challenges";
import { AppHeader } from "@/components/app-shell/AppHeader";
import { ErrorCard } from "@/components/ui/ErrorCard";
import { ConfirmSheet } from "@/components/ui/ConfirmSheet";

export default function ChallengeSessionPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { recordChallengeResult, showToast } = useApp();

  const id = typeof params?.id === "string" ? params.id : "";
  const challenge = getChallengeById(id);
  const currentIdx = CHALLENGES.findIndex((c) => c.id === id);
  const nextChallenge =
    currentIdx >= 0 && currentIdx < CHALLENGES.length - 1
      ? CHALLENGES[currentIdx + 1]
      : null;

  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  if (!challenge) {
    return (
      <main className="flex flex-1 flex-col">
        <AppHeader title="Challenge Tidak Ditemukan" backHref="/challenge" />
        <div className="page-container pt-4">
          <div className="max-w-[560px]">
            <ErrorCard
              family="learning"
              title="Soal challenge tidak tersedia"
              whatHappened={`ID soal "${id}" tidak ditemukan dalam daftar challenge.`}
              nextStep="Kembali ke Hub Challenge untuk memilih soal yang tersedia."
              recoveryLabel="Buka Hub Challenge"
              onRecover={() => router.push("/challenge")}
            />
          </div>
        </div>
      </main>
    );
  }

  const handleBackRequest = () => {
    if (answer.trim() && !submitted) {
      setConfirmExitOpen(true);
      return;
    }
    router.push("/challenge");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = answer.trim();
    if (!cleaned) return;

    const correct =
      challenge.type === "multiple-choice"
        ? cleaned === challenge.correctAnswer
        : (challenge.acceptedAnswers ?? [challenge.correctAnswer])
            .map((a) => a.toLowerCase())
            .includes(cleaned.toLowerCase());

    setIsCorrect(correct);
    setSubmitted(true);
    recordChallengeResult(
      challenge.id,
      challenge.title,
      cleaned,
      correct,
      challenge.points
    );

    if (correct) {
      showToast("Jawaban tepat!", `Kamu mendapatkan +${challenge.points} poin.`);
    }
  };

  const handleRetry = () => {
    setAnswer("");
    setSubmitted(false);
    setIsCorrect(false);
  };

  return (
    <main className="flex flex-1 flex-col">
      <AppHeader
        title={`Soal ${currentIdx + 1} dari ${CHALLENGES.length}`}
        subtitle={`${challenge.categoryLabel} · ${challenge.difficulty}`}
        onBack={handleBackRequest}
        showHelp
      />

      <div className="page-container pt-2 pb-6">
        <div className="mx-auto max-w-[700px] space-y-5">
          {/* Progress bar */}
          <div className="h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
            <div
              className="h-full rounded-full bg-primary-500 transition-all duration-300"
              style={{ width: `${Math.round(((currentIdx + 1) / CHALLENGES.length) * 100)}%` }}
            />
          </div>

          {/* Question Card */}
          <section className="rounded-[26px] border border-line bg-surface p-5 shadow-card sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-primary-50 px-3 py-1 text-[11px] font-bold text-primary-700">
                {challenge.categoryLabel}
              </span>
              <span className="text-xs font-bold text-amber-500 tabular-nums">
                +{challenge.points} poin
              </span>
            </div>

            <h1 className="mt-3.5 text-[20px] leading-snug font-extrabold text-ink-900 sm:text-[22px]">
              {challenge.title}
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-ink-700 sm:text-[15px]">
              {challenge.prompt}
            </p>

            {challenge.codeSnippet && (
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#1A1E34] p-4 font-mono text-xs leading-relaxed text-[#E8ECFF] sm:text-[13px]">
                <code>{challenge.codeSnippet}</code>
              </pre>
            )}

            {/* Hint toggle */}
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-primary-600"
              >
                <Lightbulb className="h-4 w-4" />
                {showHint ? "Sembunyikan Petunjuk" : "Butuh Petunjuk?"}
              </button>
              {showHint && (
                <div className="mt-2.5 rounded-2xl bg-amber-50 p-3.5 text-xs leading-relaxed text-ink-700">
                  {challenge.hint}
                </div>
              )}
            </div>
          </section>

          {/* Answer Form */}
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {challenge.type === "multiple-choice" && challenge.options ? (
              <div className="space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
                {challenge.options.map((opt) => {
                  const selected = answer === opt.id;
                  const showCorrectHighlight =
                    submitted && opt.id === challenge.correctAnswer;
                  const showWrongHighlight =
                    submitted && selected && opt.id !== challenge.correctAnswer;

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswer(opt.id)}
                      className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition active:scale-[0.99] ${
                        showCorrectHighlight
                          ? "border-teal-500 bg-teal-50 text-ink-900"
                          : showWrongHighlight
                          ? "border-rose-500 bg-rose-50 text-ink-900"
                          : selected
                          ? "border-primary-500 bg-primary-50 text-primary-700 shadow-sm"
                          : "border-line bg-surface text-ink-900 shadow-card hover:border-primary-500/30"
                      }`}
                    >
                      <span>{opt.label}</span>
                      {showCorrectHighlight && (
                        <CircleCheck className="h-5 w-5 shrink-0 text-teal-500" />
                      )}
                      {showWrongHighlight && (
                        <CircleX className="h-5 w-5 shrink-0 text-rose-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-[22px] border border-line bg-surface p-5 shadow-card">
                <label
                  htmlFor="challenge-short-input"
                  className="block text-xs font-semibold text-ink-700"
                >
                  Ketik Jawabanmu
                </label>
                <input
                  id="challenge-short-input"
                  type="text"
                  disabled={submitted}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Masukkan jawaban singkat..."
                  className="mt-2 h-[52px] w-full rounded-[14px] border border-line bg-canvas px-4 font-mono text-base font-bold text-ink-900 focus:border-primary-500 focus:outline-none disabled:opacity-70"
                />
              </div>
            )}

            {!submitted && (
              <button
                type="submit"
                disabled={!answer.trim()}
                className="min-h-[54px] w-full rounded-2xl bg-primary-500 px-5 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(99,91,255,0.28)] transition hover:bg-primary-600 disabled:opacity-45 active:scale-[0.98]"
              >
                Kirim Jawaban
              </button>
            )}
          </form>

          {/* Feedback & Explanation */}
          {submitted && (
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-[24px] border p-5 sm:p-6 ${
                isCorrect
                  ? "border-teal-500/35 bg-teal-50"
                  : "border-rose-500/30 bg-rose-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {isCorrect ? (
                  <CircleCheck className="h-6 w-6 text-teal-500" />
                ) : (
                  <CircleX className="h-6 w-6 text-rose-500" />
                )}
                <h2 className="text-base font-extrabold text-ink-900">
                  {isCorrect
                    ? "Mantap! Jawabanmu tepat"
                    : "Jawabanmu belum tepat"}
                </h2>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-ink-700 sm:text-[13.5px]">
                <span className="font-bold text-ink-900">Pembahasan:</span>{" "}
                {challenge.explanation}
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                {!isCorrect && (
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-4 text-sm font-bold text-ink-900"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Coba Lagi
                  </button>
                )}

                {nextChallenge ? (
                  <button
                    type="button"
                    onClick={() => router.push(`/challenge/${nextChallenge.id}`)}
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-500 px-4 text-sm font-bold text-white"
                  >
                    Soal Berikutnya
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => router.push("/challenge")}
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl bg-primary-500 px-4 text-sm font-bold text-white"
                  >
                    Selesai &amp; Kembali ke Hub
                  </button>
                )}
              </div>
            </motion.section>
          )}
        </div>
      </div>

      <ConfirmSheet
        open={confirmExitOpen}
        title="Keluar dari soal ini?"
        description="Jawaban yang sudah kamu pilih belum dikirim. Yakin ingin kembali ke Hub Challenge?"
        confirmLabel="Ya, Keluar"
        cancelLabel="Lanjutkan Mengerjakan"
        onConfirm={() => {
          setConfirmExitOpen(false);
          router.push("/challenge");
        }}
        onClose={() => setConfirmExitOpen(false)}
      />
    </main>
  );
}
