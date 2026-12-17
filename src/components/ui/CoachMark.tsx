"use client";

import React from "react";
import { Lightbulb, X } from "lucide-react";

type CoachMarkProps = {
  title: string;
  body: string;
  onDismiss: () => void;
};

export function CoachMark({ title, body, onDismiss }: CoachMarkProps) {
  return (
    <div className="relative rounded-[20px] border border-primary-500/20 bg-primary-50 p-3.5 pr-10">
      <div className="flex items-start gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary-500 text-white">
          <Lightbulb className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-primary-700">{title}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-700">{body}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Mengerti, tutup tips"
        className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full text-primary-700 hover:bg-primary-100"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
