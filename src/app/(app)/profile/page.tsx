"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Brain,
  CircleCheck,
  CircleHelp,
  GraduationCap,
  LogOut,
  MessageCircleQuestion,
  Moon,
  Monitor,
  Sparkles,
  Sun,
  Trash2,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { LESSONS } from "@/data/lessons";
import { CHALLENGES } from "@/data/challenges";
import { ConfirmSheet } from "@/components/ui/ConfirmSheet";
import { CardWaveAccent } from "@/components/ui/Waves";

export default function ProfilePage() {
  const router = useRouter();
  const {
    user,
    progress,
    preferences,
    quickLearning,
    updatePreferences,
    logout,
    resetDemoData,
    setChatbotOpen,
  } = useApp();

  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const initials = (user?.name ?? "T")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  const handleLogout = () => {
    logout();
    router.replace("/welcome");
  };

  const handleConfirmReset = () => {
    setResetConfirmOpen(false);
    resetDemoData();
    router.replace("/welcome");
  };

  return (
    <main className="page-container pt-6 pb-4 space-y-6 safe-top lg:pt-8">
      <header>
        <h1 className="text-[26px] font-extrabold tracking-tight text-ink-900 lg:text-[30px]">
          Profil &amp; Pengaturan
        </h1>
        <p className="mt-1 text-sm text-ink-700">
          Pantau pencapaian belajar dan sesuaikan tampilan aplikasi.
        </p>
      </header>

      <div className="space-y-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-7 lg:space-y-0">
        {/* Left Column: Identity + Stats */}
        <div className="space-y-5 lg:col-span-6">
          <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#635BFF] to-[#453CD1] p-6 text-white shadow-card">
            <CardWaveAccent className="absolute right-0 bottom-0 left-0 h-24 w-full" />
            <div className="relative z-10 flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-xl font-extrabold backdrop-blur-sm">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/18 px-3 py-1 text-[11px] font-bold">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Ilmu Komputer · UNJ
                </span>
                <h2 className="mt-1.5 truncate text-xl font-extrabold">{user?.name}</h2>
                <p className="truncate text-xs text-white/85">{user?.email}</p>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 gap-3.5" aria-label="Statistik belajar">
            <div className="rounded-[22px] border border-line bg-surface p-4 shadow-card sm:p-5">
              <div className="flex items-center gap-2 text-amber-500">
                <Trophy className="h-4 w-4" />
                <span className="text-xs font-semibold text-ink-500">Total Poin</span>
              </div>
              <p className="mt-2 text-2xl font-extrabold text-ink-900 tabular-nums">
                {progress.totalPoints}
              </p>
            </div>

            <div className="rounded-[22px] border border-line bg-surface p-4 shadow-card sm:p-5">
              <div className="flex items-center gap-2 text-teal-500">
                <CircleCheck className="h-4 w-4" />
                <span className="text-xs font-semibold text-ink-500">Materi Selesai</span>
              </div>
              <p className="mt-2 text-2xl font-extrabold text-ink-900 tabular-nums">
                {progress.completedLessons.length}/{LESSONS.length}
              </p>
            </div>

            <div className="rounded-[22px] border border-line bg-surface p-4 shadow-card sm:p-5">
              <div className="flex items-center gap-2 text-primary-500">
                <Brain className="h-4 w-4" />
                <span className="text-xs font-semibold text-ink-500">Challenge</span>
              </div>
              <p className="mt-2 text-2xl font-extrabold text-ink-900 tabular-nums">
                {progress.completedChallenges.length}/{CHALLENGES.length}
              </p>
            </div>

            <div className="rounded-[22px] border border-line bg-surface p-4 shadow-card sm:p-5">
              <div className="flex items-center gap-2 text-rose-500">
                <Zap className="h-4 w-4" />
                <span className="text-xs font-semibold text-ink-500">Sesi Kilat</span>
              </div>
              <p className="mt-2 text-2xl font-extrabold text-ink-900 tabular-nums">
                {quickLearning.completedSessions}x
              </p>
            </div>
          </section>
        </div>

        {/* Right Column: Support + Preferences + Actions */}
        <div className="space-y-5 lg:col-span-6">
          {/* Support Shortcuts */}
          <section className="rounded-[24px] border border-line bg-surface p-5 shadow-card space-y-2">
            <h2 className="px-1 text-xs font-bold uppercase tracking-wider text-ink-500">
              Dukungan &amp; Bantuan
            </h2>
            <Link
              href="/help"
              className="flex min-h-[48px] items-center justify-between rounded-2xl px-3 transition hover:bg-canvas"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-ink-900">
                <CircleHelp className="h-4 w-4 text-primary-500" />
                Pusat Bantuan &amp; Ulangi Tutorial
              </span>
              <ArrowRight className="h-4 w-4 text-ink-500" />
            </Link>
            <Link
              href="/faq"
              className="flex min-h-[48px] items-center justify-between rounded-2xl px-3 transition hover:bg-canvas"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-ink-900">
                <MessageCircleQuestion className="h-4 w-4 text-teal-500" />
                FAQ (6 Kategori)
              </span>
              <ArrowRight className="h-4 w-4 text-ink-500" />
            </Link>
            <button
              type="button"
              onClick={() => setChatbotOpen(true)}
              className="flex min-h-[48px] w-full items-center justify-between rounded-2xl px-3 text-left transition hover:bg-canvas"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-ink-900">
                <Sparkles className="h-4 w-4 text-amber-500" />
                Asisten Belajar Taralogi
              </span>
              <ArrowRight className="h-4 w-4 text-ink-500" />
            </button>
          </section>

          {/* Preferences */}
          <section className="rounded-[24px] border border-line bg-surface p-5 shadow-card space-y-4">
            <h2 className="px-1 text-xs font-bold uppercase tracking-wider text-ink-500">
              Preferensi Tampilan
            </h2>

            <div>
              <span className="block px-1 text-xs font-semibold text-ink-700">Tema Aplikasi</span>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {(
                  [
                    { id: "light", label: "Terang", icon: Sun },
                    { id: "dark", label: "Gelap", icon: Moon },
                    { id: "system", label: "Sistem", icon: Monitor },
                  ] as const
                ).map((opt) => {
                  const Icon = opt.icon;
                  const active = preferences.theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updatePreferences({ theme: opt.id })}
                      className={`flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl text-xs font-bold transition ${
                        active
                          ? "bg-primary-500 text-white shadow-sm"
                          : "border border-line bg-canvas text-ink-700"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-2xl bg-canvas px-4 py-3.5">
              <div className="flex items-center gap-3">
                {preferences.soundEnabled ? (
                  <Volume2 className="h-4 w-4 text-primary-500" />
                ) : (
                  <VolumeX className="h-4 w-4 text-ink-500" />
                )}
                <div>
                  <p className="text-sm font-semibold text-ink-900">Umpan Balik Interaktif</p>
                  <p className="text-[11.5px] text-ink-500">Aktifkan respon visual &amp; suara</p>
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={preferences.soundEnabled}
                onClick={() =>
                  updatePreferences({ soundEnabled: !preferences.soundEnabled })
                }
                className={`relative h-7 w-12 rounded-full transition-colors ${
                  preferences.soundEnabled ? "bg-primary-500" : "bg-line"
                }`}
              >
                <span
                  className={`block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                    preferences.soundEnabled ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Account Actions */}
          <section className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleLogout}
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-4 text-sm font-bold text-ink-900 shadow-card transition hover:bg-surface-subtle active:scale-[0.98]"
            >
              <LogOut className="h-4 w-4" />
              Keluar dari Akun
            </button>

            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-2xl border border-rose-500/25 bg-rose-50 px-4 text-sm font-bold text-rose-500 transition hover:bg-rose-500/10 active:scale-[0.98]"
            >
              <Trash2 className="h-4 w-4" />
              Reset Progres Belajar
            </button>
          </section>
        </div>
      </div>

      <ConfirmSheet
        open={resetConfirmOpen}
        title="Reset semua progres belajar?"
        description="Tindakan ini akan mengatur ulang seluruh progres materi, riwayat simulator, dan skor challenge yang tersimpan di akunmu."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        destructive
        onConfirm={handleConfirmReset}
        onClose={() => setResetConfirmOpen(false)}
      />
    </main>
  );
}
