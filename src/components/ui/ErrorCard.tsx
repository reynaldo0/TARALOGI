"use client";

import React from "react";
import { AlertCircle, RefreshCw, ShieldAlert, WifiOff } from "lucide-react";
import type { ErrorFamily } from "@/types";

type ErrorCardProps = {
  family: ErrorFamily;
  title: string;
  whatHappened: string;
  why?: string;
  nextStep: string;
  recoveryLabel?: string;
  onRecover?: () => void;
};

const FAMILY_LABELS: Record<ErrorFamily, string> = {
  "input-validation": "Validasi Input",
  learning: "Materi Pembelajaran",
  system: "Sistem",
  connection: "Koneksi & Perangkat",
  "ar-simulator": "AR & Simulator",
  "session-progress": "Sesi & Progres",
};

export function ErrorCard({
  family,
  title,
  whatHappened,
  why,
  nextStep,
  recoveryLabel,
  onRecover,
}: ErrorCardProps) {
  const Icon =
    family === "connection"
      ? WifiOff
      : family === "session-progress"
      ? ShieldAlert
      : AlertCircle;

  return (
    <div
      role="alert"
      className="rounded-[20px] border border-rose-500/25 bg-rose-50 p-4 text-ink-900"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <span className="inline-block rounded-full bg-rose-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-rose-500">
            {FAMILY_LABELS[family]}
          </span>
          <h3 className="mt-1.5 text-[15px] font-bold text-ink-900 leading-snug">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-700">{whatHappened}</p>
          {why && (
            <p className="mt-1.5 text-xs leading-relaxed text-ink-500">
              <span className="font-semibold text-ink-700">Penyebab:</span> {why}
            </p>
          )}
          <p className="mt-1.5 text-xs leading-relaxed text-ink-700">
            <span className="font-semibold text-ink-900">Langkah selanjutnya:</span> {nextStep}
          </p>
          {recoveryLabel && onRecover && (
            <button
              type="button"
              onClick={onRecover}
              className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-rose-500 px-3.5 py-2 text-xs font-semibold text-white transition active:scale-[0.98]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              {recoveryLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
