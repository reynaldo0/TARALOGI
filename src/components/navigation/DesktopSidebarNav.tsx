"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookOpen,
  CircleHelp,
  FlaskConical,
  House,
  MessageCircleQuestion,
  Sparkles,
  UserRound,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const NAV_ITEMS = [
  { href: "/home", label: "Beranda", icon: House, matchPrefix: "/home" },
  { href: "/learn", label: "Belajar", icon: BookOpen, matchPrefix: "/learn" },
  { href: "/simulator", label: "Praktik", icon: FlaskConical, matchPrefix: "/simulator" },
  { href: "/quick-learn", label: "Kilat", icon: Zap, matchPrefix: "/quick-learn" },
  { href: "/profile", label: "Profil", icon: UserRound, matchPrefix: "/profile" },
] as const;

export function DesktopSidebarNav() {
  const pathname = usePathname();
  const { user, progress, setChatbotOpen } = useApp();

  const isActiveItem = (prefix: string) => {
    if (prefix === "/simulator") {
      return (
        pathname === "/simulator" ||
        pathname === "/challenge" ||
        pathname === "/ar" ||
        pathname.startsWith("/simulator/") ||
        pathname.startsWith("/challenge/")
      );
    }
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  };

  const initials = (user?.name ?? "T")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  return (
    <aside
      aria-label="Navigasi desktop"
      className="hidden lg:flex lg:w-[256px] lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-line lg:bg-surface/95 lg:px-4 lg:py-6 lg:sticky lg:top-0 lg:h-[100dvh]"
    >
      <div>
        <Link href="/home" className="flex items-center gap-3 px-3 py-1.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-base font-extrabold text-white shadow-sm">
            T
          </div>
          <div>
            <p className="text-[16px] font-extrabold tracking-tight text-ink-900">TARALOGI</p>
            <p className="text-[11px] font-medium text-ink-500">Ilmu Komputer UNJ</p>
          </div>
        </Link>

        <nav className="mt-7 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const active = isActiveItem(item.matchPrefix);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-[46px] items-center gap-3 rounded-2xl px-3.5 text-sm font-bold transition-colors ${
                  active ? "text-white" : "text-ink-700 hover:bg-canvas hover:text-ink-900"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="desktop-nav-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-2xl bg-primary-500 shadow-[0_8px_20px_rgba(99,91,255,0.28)]"
                  />
                )}
                <Icon className="relative z-10 h-[19px] w-[19px]" strokeWidth={active ? 2.3 : 2} />
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-7 border-t border-line pt-5">
          <p className="px-3.5 text-[11px] font-bold uppercase tracking-wider text-ink-500">
            Dukungan Belajar
          </p>
          <div className="mt-2 space-y-1">
            <Link
              href="/help"
              className={`flex min-h-[42px] items-center gap-3 rounded-xl px-3.5 text-xs font-semibold transition ${
                pathname === "/help"
                  ? "bg-primary-50 text-primary-700"
                  : "text-ink-700 hover:bg-canvas"
              }`}
            >
              <CircleHelp className="h-4 w-4 text-primary-500" />
              Pusat Bantuan
            </Link>
            <Link
              href="/faq"
              className={`flex min-h-[42px] items-center gap-3 rounded-xl px-3.5 text-xs font-semibold transition ${
                pathname === "/faq"
                  ? "bg-primary-50 text-primary-700"
                  : "text-ink-700 hover:bg-canvas"
              }`}
            >
              <MessageCircleQuestion className="h-4 w-4 text-teal-500" />
              FAQ
            </Link>
            <button
              type="button"
              onClick={() => setChatbotOpen(true)}
              className="flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3.5 text-left text-xs font-semibold text-ink-700 transition hover:bg-canvas"
            >
              <Sparkles className="h-4 w-4 text-amber-500" />
              Asisten Belajar
            </button>
          </div>
        </div>
      </div>

      <Link
        href="/profile"
        className="flex items-center gap-3 rounded-2xl border border-line bg-canvas p-3 transition hover:border-primary-500/30"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-xs font-extrabold text-white">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-ink-900">{user?.name}</p>
          <p className="truncate text-[11px] font-semibold text-primary-600 tabular-nums">
            {progress.totalPoints} poin · {progress.streak} hari streak
          </p>
        </div>
      </Link>
    </aside>
  );
}
