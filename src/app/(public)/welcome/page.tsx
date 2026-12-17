"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { HeroWaveDivider } from "@/components/ui/Waves";
import { WelcomeHeroArtwork } from "@/components/ui/TopicIllustration";

export default function WelcomePage() {
  const router = useRouter();
  const { hydrated, user, onboarding } = useApp();

  useEffect(() => {
    if (!hydrated || !user) return;
    router.replace(onboarding.completed ? "/home" : "/onboarding");
  }, [hydrated, user, onboarding.completed, router]);

  return (
    <main className="flex flex-1 flex-col bg-canvas lg:grid lg:min-h-[100dvh] lg:grid-cols-12">
      {/* Organic Violet Hero — Top on mobile, Left showcase on desktop */}
      <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#635BFF] via-[#554CE8] to-[#3B32BD] px-6 pt-8 pb-8 text-white safe-top lg:col-span-6 lg:px-12 lg:py-12">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-extrabold text-primary-600">
              T
            </span>
            <span className="text-xs font-bold tracking-wide">TARALOGI · UNJ</span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/25 px-3 py-1 text-[11px] font-semibold text-teal-50">
            <GraduationCap className="h-3.5 w-3.5" />
            Ilmu Komputer
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="my-5 lg:my-8"
        >
          <WelcomeHeroArtwork />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
          {["Simulator Interaktif", "Visualisasi 3D", "Problem Solving", "Quick Learning"].map(
            (tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/15 px-3.5 py-1.5 text-[11.5px] font-semibold text-white/95 backdrop-blur-xs"
              >
                {tag}
              </span>
            )
          )}
        </div>
      </section>

      {/* Mobile Signature Wave Transition */}
      <div className="-mt-1 bg-gradient-to-r from-[#554CE8] to-[#3B32BD] lg:hidden">
        <HeroWaveDivider fillClass="fill-canvas" />
      </div>

      {/* Content & Actions */}
      <section className="flex flex-1 flex-col justify-between px-6 pt-5 pb-9 safe-bottom lg:col-span-6 lg:justify-center lg:px-16 lg:py-14">
        <div className="mx-auto w-full max-w-[460px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <span className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-3.5 py-1.5 text-xs font-bold text-primary-700 mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Pendamping Belajar Mahasiswa Tahun Pertama
            </span>
            <h1 className="text-[30px] leading-[1.16] font-extrabold tracking-tight text-ink-900 sm:text-[34px] lg:text-[40px]">
              Pahami Dasar Ilmu Komputer dengan Cara Interaktif
            </h1>
            <p className="mt-3.5 text-[15px] leading-relaxed text-ink-700 lg:text-base">
              Pelajari pemrograman, algoritma, sistem bilangan, dan pengalamatan memori lewat
              simulator langkah demi langkah, visualisasi 3D, tantangan, dan kartu belajar cepat.
            </p>
          </motion.div>

          <div className="mt-8 space-y-3.5 lg:mt-10">
            <Link
              href="/register"
              className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-primary-500 px-6 text-[15px] font-bold text-white shadow-[0_12px_26px_rgba(99,91,255,0.3)] transition hover:bg-primary-600 active:scale-[0.98]"
            >
              Mulai Belajar
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/login"
              className="flex min-h-[52px] w-full items-center justify-center rounded-2xl border border-line bg-surface px-6 text-[15px] font-bold text-primary-700 shadow-card transition hover:bg-primary-50 active:scale-[0.98]"
            >
              Sudah punya akun? Masuk
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
