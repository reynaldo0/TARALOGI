"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Calculator,
  Clock3,
  Cuboid,
  History,
  MemoryStick,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CardWaveAccent } from "@/components/ui/Waves";

export default function SimulatorHubPage() {
  const { simulatorHistory, progress } = useApp();

  return (
    <main className="page-container pt-6 pb-4 space-y-6 safe-top lg:pt-8 lg:space-y-8">
      <header>
        <h1 className="text-[26px] font-extrabold tracking-tight text-ink-900 lg:text-[30px]">
          Ruang Praktik
        </h1>
        <p className="mt-1.5 text-sm text-ink-700">
          Eksperimen langsung lewat simulator langkah demi langkah, visualisasi 3D, dan tantangan.
        </p>
      </header>

      {/* Primary Simulators */}
      <section aria-label="Pilihan Simulator" className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/simulator/number-conversion"
          className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#635BFF] to-[#463DD1] p-6 text-white shadow-[0_12px_30px_rgba(99,91,255,0.24)] transition hover:-translate-y-0.5 active:scale-[0.99]"
        >
          <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-24 w-full" />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18 backdrop-blur-sm">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-[11px] font-bold">
                <Clock3 className="h-3 w-3" /> 3 menit
              </span>
            </div>
            <h2 className="mt-4 text-[20px] font-extrabold">
              Simulator Konversi Bilangan
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-[13px]">
              Ubah Desimal ↔ Biner dan Desimal ↔ Heksadesimal dengan penjelasan pembagian &amp; bobot pangkat.
            </p>
          </div>
          <div className="relative z-10 mt-5">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-primary-700">
              Mulai Simulasi
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>

        <Link
          href="/simulator/memory"
          className="group relative flex flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#25B8A6] to-[#178E80] p-6 text-white shadow-[0_12px_30px_rgba(37,184,166,0.24)] transition hover:-translate-y-0.5 active:scale-[0.99]"
        >
          <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-24 w-full" />
          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/18 backdrop-blur-sm">
                <MemoryStick className="h-6 w-6 text-white" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-[11px] font-bold">
                <Clock3 className="h-3 w-3" /> 4 menit
              </span>
            </div>
            <h2 className="mt-4 text-[20px] font-extrabold">
              Simulator Pengalamatan RAM
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-[13px]">
              Atur kapasitas RAM, ukuran blok, dan proses untuk melihat peta alamat heksadesimal &amp; ruang kosong.
            </p>
          </div>
          <div className="relative z-10 mt-5">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-teal-500">
              Buka Simulator RAM
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      </section>

      {/* Other Practice Modes (AR/3D & Challenge) */}
      <section aria-labelledby="other-practice-heading">
        <h2 id="other-practice-heading" className="mb-3.5 text-[17px] font-bold text-ink-900">
          Mode Eksplorasi &amp; Tantangan
        </h2>
        <div className="grid grid-cols-2 gap-3.5 md:gap-4">
          <Link
            href="/ar"
            className="rounded-[22px] border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary-500/35 active:scale-[0.98] sm:p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
              <Cuboid className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 text-[15px] font-bold text-ink-900 sm:text-base">
              Visualisasi 3D
            </h3>
            <p className="mt-1 text-xs text-ink-500">Model 3D CPU, RAM &amp; Binary Tree</p>
          </Link>

          <Link
            href="/challenge"
            className="rounded-[22px] border border-line bg-surface p-4 shadow-card transition hover:-translate-y-0.5 hover:border-amber-500/40 active:scale-[0.98] sm:p-5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-500">
              <Brain className="h-5 w-5" />
            </div>
            <h3 className="mt-3.5 text-[15px] font-bold text-ink-900 sm:text-base">
              Challenge
            </h3>
            <p className="mt-1 text-xs text-ink-500 tabular-nums">
              {progress.completedChallenges.length} soal selesai
            </p>
          </Link>
        </div>
      </section>

      {/* Simulator History Summary */}
      <section className="rounded-[22px] border border-line bg-surface p-4 shadow-card sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-subtle text-ink-700">
              <History className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-ink-900">Riwayat Simulasi</p>
              <p className="text-xs text-ink-500 tabular-nums">
                {simulatorHistory.length} percobaan tersimpan
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
