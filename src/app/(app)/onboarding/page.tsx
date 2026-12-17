"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Cuboid, Zap } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CardWaveAccent } from "@/components/ui/Waves";

const STEPS = [
  {
    id: 1,
    badge: "Langkah 1 dari 3",
    title: "Jelajahi Modul Ringkas & Terstruktur",
    description:
      "Empat topik inti Ilmu Komputer—Pemrograman, Algoritma, Sistem Bilangan, dan Memori—disajikan dalam bagian pendek agar mudah dipahami.",
    accentClass: "from-[#635BFF] to-[#4A41D9]",
    icon: BookOpen,
    highlights: ["Ringkasan tiap materi", "Contoh kode siap baca", "Tautan praktik langsung"],
  },
  {
    id: 2,
    badge: "Langkah 2 dari 3",
    title: "Praktik di Simulator & Visualisasi 3D",
    description:
      "Lihat langkah konversi bilangan, amati alokasi blok alamat RAM, dan putar model 3D arsitektur komputer secara interaktif.",
    accentClass: "from-[#25B8A6] to-[#1A9486]",
    icon: Cuboid,
    highlights: ["Konversi langkah demi langkah", "Diagram blok RAM", "Visualisasi 3D interaktif"],
  },
  {
    id: 3,
    badge: "Langkah 3 dari 3",
    title: "Belajar Kilat & Uji di Challenge",
    description:
      "Gunakan kartu swipe satu tangan selama 2–3 menit di Quick Learning, lalu kumpulkan poin dari Problem Solving Challenge lengkap dengan pembahasan.",
    accentClass: "from-[#F3A64A] to-[#DF8829]",
    icon: Zap,
    highlights: ["Kartu swipe + tombol alternatif", "Mini quiz & pembahasan", "Asisten Belajar"],
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { completeOnboarding } = useApp();
  const [stepIndex, setStepIndex] = useState(0);

  const current = STEPS[stepIndex];
  const Icon = current.icon;
  const isLast = stepIndex === STEPS.length - 1;

  const finish = () => {
    completeOnboarding();
    router.replace("/home");
  };

  return (
    <main className="flex flex-1 flex-col justify-center bg-canvas px-6 py-7 safe-top safe-bottom">
      <div className="mx-auto flex w-full max-w-[520px] flex-1 flex-col justify-between lg:flex-initial lg:rounded-[32px] lg:border lg:border-line lg:bg-surface lg:p-8 lg:shadow-card">
        {/* Top row */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-primary-50 px-3.5 py-1.5 text-xs font-bold text-primary-700">
            {current.badge}
          </span>
          <button
            type="button"
            onClick={finish}
            className="min-h-[40px] rounded-xl px-3.5 text-sm font-semibold text-ink-500 transition hover:bg-surface-subtle hover:text-ink-900"
          >
            Lewati
          </button>
        </div>

        {/* Animated Card */}
        <div className="my-7 flex flex-1 flex-col justify-center lg:my-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <div
                className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${current.accentClass} p-7 text-white shadow-card`}
              >
                <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-28 w-full" />
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                  {current.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-full bg-white/18 px-3 py-1 text-xs font-semibold text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <h1 className="mt-7 text-[26px] leading-[1.2] font-extrabold tracking-tight text-ink-900">
                {current.title}
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-700">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress dots & controls */}
        <div className="space-y-5">
          <div className="flex items-center justify-center gap-2" aria-label="Progres panduan">
            {STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStepIndex(idx)}
                aria-label={`Buka langkah ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === stepIndex ? "w-8 bg-primary-500" : "w-2.5 bg-line"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (isLast) {
                finish();
              } else {
                setStepIndex((i) => i + 1);
              }
            }}
            className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 px-5 text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(99,91,255,0.28)] transition hover:bg-primary-600 active:scale-[0.98]"
          >
            {isLast ? "Mulai Belajar Sekarang" : "Lanjut"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </main>
  );
}
