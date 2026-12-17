"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CircleHelp } from "lucide-react";

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  backHref?: string;
  onBack?: () => void;
  showHelp?: boolean;
  rightSlot?: React.ReactNode;
};

export function AppHeader({
  title,
  subtitle,
  backHref,
  onBack,
  showHelp = false,
  rightSlot,
}: AppHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (backHref) {
      router.push(backHref);
      return;
    }
    router.back();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-transparent bg-canvas/90 backdrop-blur-md">
      <div className="page-container flex items-center justify-between gap-3 pt-4 pb-3.5 lg:pt-6 lg:pb-4">
        <div className="flex min-w-0 items-center gap-3">
          {(backHref || onBack) && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Kembali"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-line bg-surface text-ink-900 shadow-card transition active:scale-95"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="truncate text-[19px] font-extrabold text-ink-900 leading-tight lg:text-[22px]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 truncate text-xs text-ink-500 lg:text-[13px]">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {rightSlot}
          {showHelp && (
            <Link
              href="/help"
              aria-label="Buka Pusat Bantuan"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line bg-surface text-ink-700 shadow-card transition active:scale-95"
            >
              <CircleHelp className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
