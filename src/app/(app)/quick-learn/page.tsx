"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { QUICK_CARDS, QUICK_QUIZ } from "@/data/quickLearning";
import { CoachMark } from "@/components/ui/CoachMark";
import { ConfirmSheet } from "@/components/ui/ConfirmSheet";
import { CardWaveAccent } from "@/components/ui/Waves";

export default function QuickLearningPage() {
  const router = useRouter();
  const { onboarding, dismissCoachMark, recordQuickLearningComplete } = useApp();

  const [phase, setPhase] = useState<"cards" | "quiz" | "recap">("cards");
  const [cardIndex, setCardIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);

  const dragX = useMotionValue(0);
  const cardRotate = useTransform(dragX, [-160, 0, 160], [-8, 0, 8]);
  const rightCueOpacity = useTransform(dragX, [24, 90], [0, 1]);
  const leftCueOpacity = useTransform(dragX, [-90, -24], [1, 0]);

  const currentCard = QUICK_CARDS[cardIndex];
  const currentQuiz = QUICK_QUIZ[quizIndex];

  const goNextCard = () => {
    setDirection(1);
    if (cardIndex < QUICK_CARDS.length - 1) {
      setCardIndex((i) => i + 1);
    } else {
      setPhase("quiz");
    }
  };

  const goPrevCard = () => {
    if (cardIndex === 0) return;
    setDirection(-1);
    setCardIndex((i) => i - 1);
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x > 75 || info.velocity.x > 450) {
      goNextCard();
    } else if (info.offset.x < -75 || info.velocity.x < -450) {
      goPrevCard();
    }
    dragX.set(0);
  };

  const handleAnswerQuiz = (optIndex: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIndex);
    if (optIndex === currentQuiz.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    if (quizIndex < QUICK_QUIZ.length - 1) {
      setQuizIndex((i) => i + 1);
      setSelectedOpt(null);
    } else {
      recordQuickLearningComplete(quizScore, QUICK_QUIZ.length);
      setPhase("recap");
    }
  };

  const restartSession = () => {
    setPhase("cards");
    setCardIndex(0);
    setQuizIndex(0);
    setSelectedOpt(null);
    setQuizScore(0);
  };

  const requestExit = () => {
    if (phase === "recap" || (phase === "cards" && cardIndex === 0)) {
      router.push("/home");
      return;
    }
    setConfirmExit(true);
  };

  const accentBg =
    currentCard.accent === "teal"
      ? "from-[#25B8A6] to-[#178F81]"
      : currentCard.accent === "amber"
      ? "from-[#F3A64A] to-[#DC8523]"
      : "from-[#635BFF] to-[#473ED5]";

  return (
    <main className="flex flex-1 flex-col bg-canvas px-5 pt-5 pb-7 safe-top safe-bottom lg:justify-center lg:py-10">
      <div className="mx-auto flex w-full max-w-[500px] flex-1 flex-col justify-between lg:flex-initial">
        {/* Minimal Focused Header */}
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={requestExit}
            aria-label="Keluar dari Quick Learning"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-surface text-ink-900 shadow-card transition active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex-1 text-center">
            <p className="text-xs font-bold text-primary-600">
              {phase === "cards"
                ? `Kartu ${cardIndex + 1} dari ${QUICK_CARDS.length}`
                : phase === "quiz"
                ? `Mini Quiz ${quizIndex + 1} dari ${QUICK_QUIZ.length}`
                : "Sesi Selesai"}
            </p>
            <div className="mx-auto mt-1.5 h-1.5 w-36 overflow-hidden rounded-full bg-surface-subtle">
              <div
                className="h-full rounded-full bg-primary-500 transition-all duration-300"
                style={{
                  width:
                    phase === "cards"
                      ? `${Math.round(((cardIndex + 1) / QUICK_CARDS.length) * 70)}%`
                      : phase === "quiz"
                      ? `${70 + Math.round(((quizIndex + 1) / QUICK_QUIZ.length) * 30)}%`
                      : "100%",
                }}
              />
            </div>
          </div>

          <span className="inline-flex h-11 items-center gap-1 rounded-2xl bg-amber-50 px-3 text-xs font-bold text-amber-500">
            <Zap className="h-3.5 w-3.5" /> 2 mnt
          </span>
        </header>

        {/* BODY BY PHASE */}
        {phase === "cards" && (
          <div className="my-5 flex flex-1 flex-col justify-between gap-5">
            {!onboarding.coachMarksDismissed.quickLearn && (
              <CoachMark
                title="Belajar Satu Tangan"
                body="Geser kartu ke kanan untuk lanjut, atau ke kiri untuk meninjau ulang. Kamu juga bisa memakai tombol Sebelumnya dan Lanjut di bawah."
                onDismiss={() => dismissCoachMark("quickLearn")}
              />
            )}

            {/* Swipe Card Area */}
            <div className="relative flex flex-1 items-center justify-center py-2">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentCard.id}
                  style={{ x: dragX, rotate: cardRotate }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.42}
                  onDragEnd={handleDragEnd}
                  initial={{ opacity: 0, x: direction * 60, scale: 0.96 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -direction * 70, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`relative flex min-h-[350px] w-full cursor-grab flex-col justify-between overflow-hidden rounded-[30px] bg-gradient-to-br ${accentBg} p-6 text-white shadow-[0_18px_40px_rgba(35,38,75,0.18)] active:cursor-grabbing sm:p-7`}
                >
                  <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-28 w-full" />

                  <motion.span
                    style={{ opacity: rightCueOpacity }}
                    className="pointer-events-none absolute top-5 right-5 z-20 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-primary-700 shadow-sm"
                  >
                    Lanjut →
                  </motion.span>
                  <motion.span
                    style={{ opacity: leftCueOpacity }}
                    className="pointer-events-none absolute top-5 left-5 z-20 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-amber-600 shadow-sm"
                  >
                    ← Tinjau
                  </motion.span>

                  <div className="relative z-10">
                    <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold">
                      {currentCard.topic}
                    </span>
                    <h1 className="mt-4 text-[25px] leading-tight font-extrabold">
                      {currentCard.title}
                    </h1>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/95">
                      {currentCard.keyIdea}
                    </p>
                  </div>

                  {currentCard.example && (
                    <div className="relative z-10 mt-6 rounded-2xl bg-black/22 px-4 py-3 font-mono text-xs font-semibold text-white backdrop-blur-sm">
                      {currentCard.example}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Gesture cue + Accessible button alternatives */}
            <div className="space-y-3">
              <p className="text-center text-xs font-medium text-ink-500">
                ← Geser kiri: Tinjau · Geser kanan: Lanjut →
              </p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={goPrevCard}
                  disabled={cardIndex === 0}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-4 text-sm font-bold text-ink-900 shadow-card transition disabled:opacity-40 active:scale-[0.98]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={goNextCard}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-primary-500 px-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(99,91,255,0.28)] transition hover:bg-primary-600 active:scale-[0.98]"
                >
                  {cardIndex === QUICK_CARDS.length - 1 ? "Mulai Mini Quiz" : "Lanjut"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {phase === "quiz" && (
          <div className="my-6 flex flex-1 flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="rounded-[26px] border border-line bg-surface p-5 shadow-card sm:p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1 text-[11px] font-bold text-primary-700">
                  <Sparkles className="h-3.5 w-3.5" />
                  Rekap Mini Quiz
                </span>
                <h1 className="mt-3 text-[19px] leading-snug font-extrabold text-ink-900">
                  {currentQuiz.question}
                </h1>
              </div>

              <div className="space-y-2.5">
                {currentQuiz.options.map((opt, idx) => {
                  const picked = selectedOpt === idx;
                  const isRight = idx === currentQuiz.correctIndex;
                  const reveal = selectedOpt !== null;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={reveal}
                      onClick={() => handleAnswerQuiz(idx)}
                      className={`flex min-h-[56px] w-full items-center justify-between rounded-2xl border px-4 text-left text-sm font-bold transition active:scale-[0.99] ${
                        reveal && isRight
                          ? "border-teal-500 bg-teal-50 text-ink-900"
                          : reveal && picked && !isRight
                          ? "border-rose-500 bg-rose-50 text-ink-900"
                          : "border-line bg-surface text-ink-900 shadow-card hover:border-primary-500/40"
                      }`}
                    >
                      <span>{opt}</span>
                      {reveal && isRight && <CircleCheck className="h-5 w-5 text-teal-500" />}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="rounded-2xl bg-primary-50 p-4 text-xs leading-relaxed text-ink-700">
                  <span className="font-bold text-primary-700">Penjelasan: </span>
                  {currentQuiz.explanation}
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={selectedOpt === null}
              onClick={handleNextQuiz}
              className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 px-5 text-sm font-bold text-white disabled:opacity-45 active:scale-[0.98]"
            >
              {quizIndex === QUICK_QUIZ.length - 1 ? "Lihat Rekap Sesi" : "Pertanyaan Berikutnya"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {phase === "recap" && (
          <div className="my-6 flex flex-1 flex-col justify-between">
            <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#635BFF] to-[#25B8A6] p-7 text-center text-white shadow-card">
              <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-28 w-full" />
              <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                <Trophy className="h-8 w-8 text-amber-300" />
              </div>
              <h1 className="relative z-10 mt-4 text-2xl font-extrabold">
                Sesi Kilat Selesai!
              </h1>
              <p className="relative z-10 mt-2 text-sm text-white/90">
                Kamu meninjau {QUICK_CARDS.length} konsep inti dan menjawab{" "}
                <span className="font-extrabold">
                  {quizScore} dari {QUICK_QUIZ.length}
                </span>{" "}
                mini quiz dengan benar.
              </p>
              <div className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-extrabold text-primary-700 tabular-nums">
                +{quizScore * 15 + 15} Poin Tersimpan
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                href="/home"
                className="flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-primary-500 px-5 text-sm font-bold text-white shadow-card"
              >
                Kembali ke Beranda
              </Link>
              <button
                type="button"
                onClick={restartSession}
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-5 text-sm font-bold text-ink-900"
              >
                <RotateCcw className="h-4 w-4" />
                Ulangi Sesi Quick Learning
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmSheet
        open={confirmExit}
        title="Keluar dari Quick Learning?"
        description="Progres sesi singkat ini belum selesai. Kamu bisa menyelesaikannya dalam kurang dari 2 menit."
        confirmLabel="Keluar ke Beranda"
        cancelLabel="Lanjut Belajar"
        onConfirm={() => {
          setConfirmExit(false);
          router.push("/home");
        }}
        onClose={() => setConfirmExit(false)}
      />
    </main>
  );
}
